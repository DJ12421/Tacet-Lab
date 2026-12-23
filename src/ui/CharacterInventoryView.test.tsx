import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { defaultSettings, characterCatalog, weaponCatalog } from '../game-data'
import { db } from '../storage/database'
import * as loadouts from '../storage/loadouts'
import { CharacterInventory } from './CharacterInventoryView'

vi.mock('./CharacterShowcase', () => ({ CharacterShowcase: () => null }))

describe('character inventory creation', () => {
  beforeEach(async () => {
    db.close()
    await db.delete()
    await db.open()
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
  })

  afterAll(() => db.close())

  function openPicker(refresh = vi.fn(async () => {}), includeOtherCharacters = false) {
    render(<CharacterInventory owned={[]} settings={defaultSettings} roverGender="male" refresh={refresh}/>)
    fireEvent.click(screen.getByRole('button', { name: 'Add character' }))
    const picker = screen.getByRole('dialog', { name: 'Choose a character' })
    if (!includeOtherCharacters) fireEvent.change(within(picker).getByPlaceholderText('Search by name...'), { target: { value: 'Anna' } })
    return { picker, refresh, anna: within(picker).getByRole('button', { name: /^Anna Fusion/ }) }
  }

  it('shows a failed local write, keeps the picker open and supports a successful retry', async () => {
    const create = vi.spyOn(loadouts, 'createOwnedCharacterWithDefaultWeapon')
      .mockRejectedValueOnce({ name: 'AbortError', message: 'The transaction was aborted.' })
    const { picker, refresh, anna } = openPicker()
    fireEvent.click(anna)

    expect(await within(picker).findByRole('alert')).toHaveTextContent('The transaction was aborted.')
    expect(anna).toBeEnabled()
    expect(refresh).not.toHaveBeenCalled()
    expect(await db.characters.count()).toBe(0)
    expect(await db.weapons.count()).toBe(0)
    expect(await db.equippedLoadouts.count()).toBe(0)

    fireEvent.click(anna)
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(refresh).toHaveBeenCalledOnce()
    expect(create).toHaveBeenCalledTimes(2)
    const [character] = await db.characters.toArray()
    expect(character.catalogId).toBe(characterCatalog.find((item) => item.name === 'Anna')?.id)
    const [weapon] = await db.weapons.toArray()
    expect(weapon.equippedBy).toBe(character.id)
    expect(weaponCatalog.find((item) => item.id === weapon.catalogId)?.name).toBe('Training Rectifier')
    expect(await db.equippedLoadouts.count()).toBe(1)
  }, 15_000)

  it('does not start another write while an addition is pending', async () => {
    const original = loadouts.createOwnedCharacterWithDefaultWeapon
    let finish!: () => void
    const pending = new Promise<void>((resolve) => { finish = resolve })
    const create = vi.spyOn(loadouts, 'createOwnedCharacterWithDefaultWeapon')
      .mockImplementation(async (id) => { await pending; return original(id) })
    const { picker, anna, refresh } = openPicker(undefined, true)
    fireEvent.click(anna)
    expect(anna).toBeDisabled()
    expect(within(picker).getByRole('status')).toHaveTextContent('Adding character')
    fireEvent.click(anna)
    fireEvent.click(within(picker).getByRole('button', { name: /^Aalto Aero/ }))
    expect(create).toHaveBeenCalledOnce()
    await act(async () => { finish() })
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(refresh).toHaveBeenCalledOnce()
    expect(await db.characters.count()).toBe(1)
    expect(await db.weapons.count()).toBe(1)
  })

  it('distinguishes a saved character from a failed refresh and prevents another write', async () => {
    const refresh = vi.fn(async () => { throw new Error('Refresh failed') })
    const { anna } = openPicker(refresh)
    fireEvent.click(anna)
    expect(await screen.findByRole('alert')).toHaveTextContent('The character was saved')
    expect(screen.getByRole('button', { name: 'Add character' })).toBeDisabled()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(await db.characters.count()).toBe(1)
    expect(await db.weapons.count()).toBe(1)
  })
})
