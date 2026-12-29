// ?search=a&search=b дає масив. Беремо параметр, лише коли він один.
export function getSearchParam(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}
