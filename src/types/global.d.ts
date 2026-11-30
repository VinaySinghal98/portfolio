// Tells TypeScript that CSS files are valid imports (side-effect and module)
declare module '*.css' {
  const content: Record<string, string>
  export default content
}
