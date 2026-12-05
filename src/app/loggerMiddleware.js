export const loggerMiddleware = store => next => action => {
  const started = performance.now()
  const result = next(action)
  const elapsed = (performance.now() - started).toFixed(2)
  if (import.meta.env.DEV) {
    console.groupCollapsed(`%cRedux action: ${action.type}`, 'color:#c026d3;font-weight:bold')
    console.log('Action:', action)
    console.log('Next state:', store.getState())
    console.log(`Duration: ${elapsed}ms`)
    console.groupEnd()
  }
  return result
}
