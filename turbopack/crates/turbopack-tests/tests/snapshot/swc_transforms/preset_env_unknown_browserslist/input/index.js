// When browserslist-rs can't resolve the target (e.g. "chrome 99999"),
// preset-env should be skipped entirely instead of enabling all transforms.
// Without the fix this panics: the generator transform has a todo!() for **.

async function compute() {
  return 10n ** 18n
}

console.log(compute())

export default 123
