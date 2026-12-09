module.exports = (obj, keys) => {
  const ret = {}
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]
    const value = obj[key]
    if (value == null) continue
    ret[key] = value
  }
  return ret
}
