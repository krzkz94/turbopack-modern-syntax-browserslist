# Individual Grep Commands for Modern JavaScript Syntax

Use these individual grep commands to check for specific modern syntax in your bundled JavaScript files.

## Basic Usage
```bash
# Search in current directory
grep -r "PATTERN" . --include="*.js" --include="*.mjs"

# Search in specific directory (e.g., built files)
grep -r "PATTERN" .next/static/chunks --include="*.js" --include="*.mjs"
```

## 1. Optional Chaining (?.) - ES2020
```bash
grep -r '\?\.' .next/static/chunks --include="*.js"
```

## 2. Nullish Coalescing (??) - ES2020
```bash
grep -r '\?\?' .next/static/chunks --include="*.js"
```

## 3. Logical Assignment Operators - ES2021

### Nullish Coalescing Assignment (??=)
```bash
grep -r '\?\?=' .next/static/chunks --include="*.js"
```

### Logical AND Assignment (&&=)
```bash
grep -r '&&=' .next/static/chunks --include="*.js"
```

### Logical OR Assignment (||=)
```bash
grep -r '||=' .next/static/chunks --include="*.js"
```

## 4. Private Class Fields (#field) - ES2022
```bash
grep -r '#[a-zA-Z_$][a-zA-Z0-9_$]*\s*[=;]' .next/static/chunks --include="*.js"
```

## 5. BigInt Literals (123n) - ES2020
```bash
grep -r '[0-9]+n\b' .next/static/chunks --include="*.js"
```

## 6. Static Class Fields - ES2022
```bash
grep -r 'static\s\+[a-zA-Z_$]' .next/static/chunks --include="*.js"
```

## 7. Dynamic Imports - ES2020
```bash
grep -r 'import\s*(' .next/static/chunks --include="*.js"
```

## 8. Async/Await - ES2017

### Async Functions
```bash
grep -r 'async\s\+function\|async\s*(' .next/static/chunks --include="*.js"
```

### Await Expressions  
```bash
grep -r 'await\s\+' .next/static/chunks --include="*.js"
```

## 9. Arrow Functions - ES2015
```bash
grep -r '=>' .next/static/chunks --include="*.js"
```

## 10. Template Literals with Expressions - ES2015
```bash
grep -r '`[^`]*\$\{[^}]*\}[^`]*`' .next/static/chunks --include="*.js"
```

## 11. Destructuring Assignment - ES2015

### Object Destructuring
```bash
grep -r 'const\s*{\s*[a-zA-Z_$].*}\s*=' .next/static/chunks --include="*.js"
```

### Array Destructuring
```bash
grep -r 'const\s*\[\s*[a-zA-Z_$].*\]\s*=' .next/static/chunks --include="*.js"
```

## 12. Spread Operator (...) - ES2015/ES2018
```bash
grep -r '\.\.\.[a-zA-Z_$]' .next/static/chunks --include="*.js"
```

## 13. Object Shorthand Properties - ES2015
```bash
grep -r '{\s*[a-zA-Z_$][a-zA-Z0-9_$]*\s*,' .next/static/chunks --include="*.js"
```

## 14. Default Parameters - ES2015
```bash
grep -r 'function.*=.*\)|.*=.*\)\s*{' .next/static/chunks --include="*.js"
```

## Advanced Searches

### Find files with ANY modern syntax
```bash
grep -r -l '\?\.\|\?\?\|#[a-zA-Z_$]\|[0-9]\+n\b\|=>' .next/static/chunks --include="*.js"
```

### Count occurrences
```bash
grep -r '\?\.' .next/static/chunks --include="*.js" | wc -l
```

### Show line numbers
```bash
grep -rn '\?\.' .next/static/chunks --include="*.js"
```

### Case insensitive search
```bash
grep -ri 'async\s\+function' .next/static/chunks --include="*.js"
```

## Quick Test Commands

Test if any modern syntax exists:
```bash
# One-liner to check multiple patterns
grep -r '\?\.\|\?\?\|#[a-zA-Z_$]\|[0-9]\+n\b' .next/static/chunks --include="*.js" && echo "❌ Modern syntax found" || echo "✅ No modern syntax found"
```

Check specific features quickly:
```bash
# Just optional chaining and nullish coalescing
grep -r '\?\.\|\?\?' .next/static/chunks --include="*.js"
```
