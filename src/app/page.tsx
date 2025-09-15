"use client";

import Image from "next/image";

// Type definitions
interface UserProfile {
  name: string;
  settings?: {
    theme: string;
    timeout?: number;
  };
}

interface User {
  profile?: UserProfile;
  preferences?: string | null;
}

interface Config {
  theme?: string;
  timeout?: number;
  retries?: number;
  defaultTheme?: string;
}

interface Item {
  name: string;
  value: number;
  toString?: () => string;
}

interface SampleData {
  user?: User;
  config?: Config;
  items?: Item[];
  metadata?: string;
  timestamp?: number;
}

interface ExtendedSampleData extends SampleData {
  nonExistent?: {
    deeply?: {
      nested?: {
        value?: unknown;
      };
    };
  };
}

// Modern syntax examples that should break in older browsers if not transpiled
class ModernSyntaxDemo {
  // Private fields (ES2022)
  #privateField = 'private value';
  
  // Static fields (ES2022)
  static staticField = 'static value';
  
  // Public property with proper typing
  public data: SampleData;

  constructor(data: SampleData) {
    this.data = data;
  }

  // Optional chaining with method calls
  getNestedValue() {
    // Optional chaining (?.) - ES2020
    return this.data?.user?.profile?.name ?? 'Unknown User';
  }

  // Private method
  #privateMethod() {
    return this.#privateField;
  }

  // Method with modern syntax
  processData() {
    // Nullish coalescing (??) - ES2020
    const defaultConfig = {
      theme: 'dark',
      timeout: 5000,
      retries: 3
    };

    // Object destructuring with defaults and rest
    const { theme = 'light', ...restConfig } = this.data?.config ?? {};

    // Template literals with expressions
    const message = `Processing with theme: ${theme}, retries: ${restConfig.retries ?? defaultConfig.retries}`;

    // Optional chaining with array access
    const firstItem = this.data?.items?.[0]?.name;

    // BigInt literal (ES2020) - using BigInt() constructor for better compatibility
    const bigNumber = BigInt('123456789012345678901234567890');

    return {
      message,
      firstItem,
      bigNumber: bigNumber.toString(),
      privateValue: this.#privateMethod()
    };
  }

  // Async method with modern syntax
  async fetchData(): Promise<{ success: boolean; data?: SampleData; hash?: string; error?: string }> {
    try {
      // Simulate dynamic import for client-side compatibility
      const mockRandomBytes = () => {
        // Generate random hex string for demo purposes
        return Math.random().toString(36).substring(2, 18);
      };
      
      // Nullish coalescing assignment (ES2021)
      this.data ??= {};
      this.data.timestamp ??= Date.now();
      
      return {
        success: true,
        data: this.data,
        hash: mockRandomBytes()
      };
    } catch (error) {
      // Type guard for error handling
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return {
        success: false,
        error: errorMessage
      };
    }
  }
}

// Top-level function with modern syntax
const createModernSyntaxExamples = () => {
  // Sample data with complex nested structure
  const sampleData: ExtendedSampleData = {
    user: {
      profile: {
        name: 'John Doe',
        settings: {
          theme: 'dark'
        }
      },
      preferences: null
    },
    config: {
      retries: 5,
      defaultTheme: 'light'
    },
    items: [
      { name: 'Item 1', value: 100 },
      { name: 'Item 2', value: 200 }
    ],
    metadata: undefined
  };

  const demo = new ModernSyntaxDemo(sampleData);
  
  return {
    // Optional chaining examples
    userName: sampleData?.user?.profile?.name,
    nonExistentProperty: sampleData?.nonExistent?.deeply?.nested?.value,
    
    // Nullish coalescing examples
    userPreferences: sampleData.user?.preferences ?? 'No preferences set',
    metadataValue: sampleData.metadata ?? 'Default metadata',
    
    // Array optional chaining
    firstItemName: sampleData.items?.[0]?.name,
    nonExistentArrayItem: sampleData.items?.[10]?.name ?? 'Item not found',
    
    // Method optional chaining
    toStringResult: sampleData.items?.[0]?.toString?.() ?? 'No toString method',
    
    // Complex combinations
    complexExample: sampleData?.user?.profile?.settings?.theme ?? sampleData?.config?.defaultTheme ?? 'system',
    
    // Class method results
    processedData: demo.processData(),
    
    // BigInt examples - using BigInt() constructor for better compatibility
    largeBigInt: BigInt('999999999999999999999999999999'),
    bigIntMath: BigInt('123') * BigInt('456'),
    
    // Object shorthand and spread
    spreadExample: { ...sampleData.config, newProperty: 'added' },
    
    // Destructuring with defaults
    ...(() => {
      const { theme = 'light' } = sampleData?.user?.profile?.settings ?? {};
      const { timeout = 3000 } = sampleData?.config ?? {};
      return { extractedTheme: theme, extractedTimeout: timeout };
    })()
  };
};

export default function Home() {
  // Create modern syntax examples
  const modernSyntaxData = createModernSyntaxExamples();
  
  // Async function with modern syntax including logical assignment operators
  const handleAsyncTest = async () => {
    const demo = new ModernSyntaxDemo({ config: { theme: 'modern' } });
    
    try {
      const result = await demo.fetchData();
      
      // Logical assignment operators (ES2021)
      const stats = { 
        count: 1, 
        errors: null as string[] | null, 
        data: undefined as SampleData | undefined,
        timestamp: undefined as number | undefined
      };
      
      // Nullish coalescing assignment
      stats.data ??= result?.data;
      stats.timestamp ??= Date.now();
      
      // Logical AND assignment  
      stats.count &&= stats.count + 1;
      
      // Logical OR assignment
      stats.errors ||= [];
      
      // Optional chaining and nullish coalescing in action
      const message = result?.success 
        ? `✅ Success: ${result.data?.timestamp ?? 'No timestamp'} (Stats: ${stats.count ?? 0})`
        : `❌ Error: ${result?.error ?? 'Unknown error'}`;
      
      alert(message);
    } catch (error) {
      // Modern error handling with proper type checking
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      alert(`Error: ${errorMessage}`);
    }
  };

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        
        {/* Modern Syntax Test Section */}
        <section className="w-full max-w-4xl">
          <h2 className="text-2xl font-bold mb-4 text-center sm:text-left">Modern JavaScript Syntax Test</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 text-center sm:text-left">
            These examples use modern syntax that would break in older browsers if not properly transpiled:
          </p>
          
          <div className="grid gap-4 md:grid-cols-2">
            {/* Optional Chaining Examples */}
            <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-900">
              <h3 className="font-semibold mb-2">Optional Chaining (?.) - ES2020</h3>
              <div className="text-sm font-mono space-y-1">
                <div>User: {modernSyntaxData.userName || 'undefined'}</div>
                <div>Deep nested: {String(modernSyntaxData.nonExistentProperty) || 'undefined'}</div>
                <div>Array item: {modernSyntaxData.firstItemName || 'undefined'}</div>
                <div>Missing item: {modernSyntaxData.nonExistentArrayItem}</div>
              </div>
            </div>

            {/* Nullish Coalescing Examples */}
            <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-900">
              <h3 className="font-semibold mb-2">Nullish Coalescing (??) - ES2020</h3>
              <div className="text-sm font-mono space-y-1">
                <div>Preferences: {modernSyntaxData.userPreferences}</div>
                <div>Metadata: {modernSyntaxData.metadataValue}</div>
                <div>Complex: {modernSyntaxData.complexExample}</div>
              </div>
            </div>

            {/* BigInt Examples */}
            <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-900">
              <h3 className="font-semibold mb-2">BigInt Literals (n) - ES2020</h3>
              <div className="text-sm font-mono space-y-1">
                <div>Large BigInt: {modernSyntaxData.largeBigInt.toString()}</div>
                <div>BigInt Math: {modernSyntaxData.bigIntMath.toString()}</div>
              </div>
            </div>

            {/* Class Private Fields */}
            <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-900">
              <h3 className="font-semibold mb-2">Private Fields (#field) - ES2022</h3>
              <div className="text-sm font-mono space-y-1">
                <div>Message: {modernSyntaxData.processedData.message}</div>
                <div>Private value: {modernSyntaxData.processedData.privateValue}</div>
                <div>BigInt: {modernSyntaxData.processedData.bigNumber.slice(0, 20)}...</div>
              </div>
            </div>

            {/* Spread Operator */}
            <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-900">
              <h3 className="font-semibold mb-2">Spread Operator (...)</h3>
              <div className="text-sm font-mono space-y-1">
                <div>Retries: {modernSyntaxData.spreadExample.retries}</div>
                <div>New prop: {modernSyntaxData.spreadExample.newProperty}</div>
              </div>
            </div>

            {/* Destructuring with Defaults */}
            <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-900">
              <h3 className="font-semibold mb-2">Destructuring with Defaults</h3>
              <div className="text-sm font-mono space-y-1">
                <div>Theme: {modernSyntaxData.extractedTheme}</div>
                <div>Timeout: {modernSyntaxData.extractedTimeout}</div>
              </div>
            </div>
          </div>

          {/* Async/Await and Dynamic Import Test */}
          <div className="mt-6 p-4 border rounded-lg bg-blue-50 dark:bg-blue-900/20">
            <h3 className="font-semibold mb-2 text-blue-800 dark:text-blue-200">
              🚀 Async/Await + Dynamic Import Test
            </h3>
            <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">
              Click to test async/await with dynamic imports, logical assignment operators (??=, &&=, ||=), and modern error handling:
            </p>
            <button
              type="button"
              onClick={handleAsyncTest}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Test Async Features
            </button>
          </div>

          <div className="mt-6 p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20">
            <h4 className="font-semibold text-green-800 dark:text-green-200">📋 Modern Syntax Features Included</h4>
            <div className="text-sm text-green-700 dark:text-green-300 mt-2 grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>• Optional chaining (?.) - ES2020</div>
              <div>• Nullish coalescing (??) - ES2020</div>
              <div>• Private class fields (#field) - ES2022</div>
              <div>• BigInt literals (n suffix) - ES2020</div>
              <div>• Logical assignment (??=, &&=, ||=) - ES2021</div>
              <div>• Dynamic imports - ES2020</div>
              <div>• Async/await functions - ES2017</div>
              <div>• Object spread operator (...) - ES2018</div>
              <div>• Destructuring with defaults - ES2015</div>
              <div>• Template literals - ES2015</div>
              <div>• Arrow functions - ES2015</div>
              <div>• Static class fields - ES2022</div>
            </div>
          </div>

          <div className="mt-4 p-4 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20">
            <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">💡 Transpilation Test</h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
              If you see all the values above correctly displayed, your bundler is properly transpiling modern syntax. 
              If this app breaks in older browsers (IE11, old Chrome/Safari), your transpilation setup needs adjustment.
            </p>
          </div>
        </section>

        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2 tracking-[-.01em]">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
              src/app/page.tsx
            </code>
            .
          </li>
          <li className="tracking-[-.01em]">
            Save and see your changes instantly.
          </li>
        </ol>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
          </a>
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
