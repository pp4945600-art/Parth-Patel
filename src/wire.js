import { createContext, useContext } from 'react'

// "Wireframe" mode: the whole site can be flipped back to its blueprint.
export const WireCtx = createContext({ wire: false, setWire: () => {} })
export const useWire = () => useContext(WireCtx)
