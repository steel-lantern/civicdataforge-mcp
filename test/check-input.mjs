// Checks a printed example against the live Apify input form.
// Small on purpose: only the rules Apify input forms use. An unknown field is a problem here, because it would be ignored in a run.

const typeOf = (value) => (value === null ? "null" : Array.isArray(value) ? "array" : Number.isInteger(value) ? "integer" : typeof value);

/** What is wrong with an input, given the product's form. An empty list means it fits. */
export function problems(value, form, path = "input") {
  const found = [], type = typeOf(value);
  if (form.nullable && value === null) return found;
  const wanted = form.type ? [form.type].flat() : [];
  if (wanted.length && !wanted.includes(type) && !(type === "integer" && wanted.includes("number"))) return [`${path}: ${type}, the form wants ${wanted.join(" or ")}`];
  if (form.enum && !form.enum.includes(value)) found.push(`${path}: ${JSON.stringify(value)} is not a choice`);
  if (typeof value === "number") {
    if (value < form.minimum) found.push(`${path}: below ${form.minimum}`);
    if (value > form.maximum) found.push(`${path}: above ${form.maximum}`);
  }
  if (type === "string") {
    if (value.length < form.minLength || value.length > form.maxLength) found.push(`${path}: wrong length`);
    if (form.pattern && !new RegExp(form.pattern).test(value)) found.push(`${path}: does not fit ${form.pattern}`);
  }
  if (type === "array") {
    if (value.length < form.minItems || value.length > form.maxItems) found.push(`${path}: wrong number of items`);
    if (form.items) value.forEach((item, i) => found.push(...problems(item, form.items, `${path}[${i}]`)));
  }
  if (type === "object") {
    for (const name of form.required ?? []) if (!Object.hasOwn(value, name)) found.push(`${path}.${name}: required`);
    for (const [name, item] of Object.entries(value)) {
      if (form.properties && Object.hasOwn(form.properties, name)) found.push(...problems(item, form.properties[name], `${path}.${name}`));
      else if (form.properties && form.additionalProperties !== true) found.push(`${path}.${name}: not in the form`);
    }
  }
  return found;
}
