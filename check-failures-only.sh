#!/bin/bash

# Modern Syntax Failure Detection - Shows ONLY what fails to transpile
# Returns counts and examples of untranspiled modern syntax

RED='\033[0;31m'
YELLOW='\033[1;33m'
BOLD='\033[1m'
NC='\033[0m'

SEARCH_PATH="${1:-.next/static/chunks}"
FAILED=0

echo -e "${BOLD}🔥 TRANSPILATION FAILURES ONLY${NC}"
echo "========================================"

if [ ! -d "$SEARCH_PATH" ]; then
    echo -e "${YELLOW}Directory $SEARCH_PATH not found. Checking current directory...${NC}"
    SEARCH_PATH="."
fi

# Function to check and report ONLY failures
check_failure() {
    local pattern="$1"
    local name="$2"
    local description="$3"
    local files
    local count
    
    files=$(grep -r "$pattern" "$SEARCH_PATH" --include="*.js" --include="*.mjs" 2>/dev/null)
    
    if [ -n "$files" ]; then
        count=$(echo "$files" | wc -l | tr -d ' ')
        echo -e "${RED}❌ FAILED: $name ($count occurrences)${NC}"
        echo -e "${YELLOW}   → $description${NC}"
        
        # Show first few examples
        echo "$files" | head -3 | sed 's/^/     /'
        if [ "$count" -gt 3 ]; then
            echo -e "     ${YELLOW}... and $(($count - 3)) more${NC}"
        fi
        echo ""
        FAILED=1
        return 1
    fi
    return 0
}

echo "Searching in: $SEARCH_PATH"
echo ""

# Check all modern syntax patterns
check_failure '\?\.' "Optional Chaining (?.)" "Should be transpiled to conditional checks"

check_failure '\?\?\s*[^=]' "Nullish Coalescing (??)" "Should be transpiled to != null checks"

check_failure '\?\?=' "Nullish Assignment (??=)" "Should be transpiled to conditional assignment"

check_failure '&&=' "Logical AND Assignment (&&=)" "Should be transpiled to if(x) x = y"

check_failure '\|\|=' "Logical OR Assignment (||=)" "Should be transpiled to if(!x) x = y"

check_failure '#[a-zA-Z_$][a-zA-Z0-9_$]*\s*[=;]' "Private Class Fields (#field)" "Should be transpiled to WeakMap or symbols"

check_failure '\b[0-9]+n\b' "BigInt Literals (123n)" "Should be transpiled to BigInt('123')"

check_failure 'static\s+[a-zA-Z_$][a-zA-Z0-9_$]*\s*=' "Static Class Fields" "Should be transpiled to prototype assignment"

check_failure 'import\s*\(' "Dynamic Imports" "May need polyfill for older browsers"

# Advanced patterns that often survive transpilation
check_failure '\?\.\s*\[' "Optional Array Access" "?.[] should be transpiled"

check_failure '\?\.\s*\(' "Optional Method Calls" "?.() should be transpiled"

check_failure '`[^`]*\$\{[^}]*\}.*\$\{[^}]*\}[^`]*`' "Complex Template Literals" "Multiple expressions in template"

check_failure '\.\.\.(?!function)' "Spread in Objects/Arrays" "Spread operator usage"

check_failure 'const\s*\{[^}]*\.\.\.[^}]*\}' "Rest in Destructuring" "Object rest patterns"

echo "========================================"
if [ $FAILED -eq 1 ]; then
    echo -e "${RED}${BOLD}⚠️  TRANSPILATION ISSUES DETECTED${NC}"
    echo -e "${YELLOW}These modern syntax patterns were found in your bundle.${NC}"
    echo -e "${YELLOW}They may break in older browsers that don't support them.${NC}"
else
    echo -e "✅ No modern syntax failures detected!"
    echo -e "All syntax appears to be properly transpiled."
fi
echo ""

# Summary counts for all patterns combined
echo -e "${BOLD}SUMMARY COUNTS:${NC}"
total_optional_chaining=$(grep -r '\?\.' "$SEARCH_PATH" --include="*.js" --include="*.mjs" 2>/dev/null | wc -l | tr -d ' ')
total_nullish=$(grep -r '\?\?' "$SEARCH_PATH" --include="*.js" --include="*.mjs" 2>/dev/null | wc -l | tr -d ' ')
total_private_fields=$(grep -r '#[a-zA-Z_$]' "$SEARCH_PATH" --include="*.js" --include="*.mjs" 2>/dev/null | wc -l | tr -d ' ')
total_bigint=$(grep -r '\b[0-9]+n\b' "$SEARCH_PATH" --include="*.js" --include="*.mjs" 2>/dev/null | wc -l | tr -d ' ')

[ "$total_optional_chaining" -gt 0 ] && echo "• Optional chaining (?.): $total_optional_chaining"
[ "$total_nullish" -gt 0 ] && echo "• Nullish operators (??): $total_nullish"  
[ "$total_private_fields" -gt 0 ] && echo "• Private fields (#): $total_private_fields"
[ "$total_bigint" -gt 0 ] && echo "• BigInt literals (n): $total_bigint"

echo ""
echo -e "${YELLOW}💡 Run after: npm run build${NC}"
echo -e "${YELLOW}Usage: ./check-failures-only.sh .next/static/chunks${NC}"
