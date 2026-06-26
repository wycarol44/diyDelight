/**
 * Validate a car configuration.
 * Returns null if valid, or an error string if invalid.
 */
export const validateCarConfig = ({ name, exterior, interior, wheels, engine }) => {
  if (!name || name.trim() === '') {
    return 'Please give your car a name.'
  }
  if (!exterior) return 'Please select an exterior color.'
  if (!interior) return 'Please select an interior style.'
  if (!wheels)   return 'Please select a wheel package.'
  if (!engine)   return 'Please select an engine.'

  // Incompatible combo: Hybrid can't use Off-Road wheels
  if (engine === 'Hybrid 2.0L' && wheels === 'Off-Road 20"') {
    return 'The Hybrid 2.0L engine is not compatible with Off-Road 20" wheels — the torque output is too low for off-road performance.'
  }

  return null
}
