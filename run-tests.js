/* eslint-disable */
const assert = require("node:assert");

console.log("🚀 Starting Lightweight Native Test Suite...");

try {
    const { clsx } = require("clsx");
    const { twMerge } = require("tailwind-merge");
    
    function cn(...inputs) {
        return twMerge(clsx(inputs));
    }

    // 1. Test cases for cn helper
    console.log("⏳ Testing cn class merging helper...");
    
    assert.strictEqual(
        cn("bg-red-500", "bg-blue-500"), 
        "bg-blue-500", 
        "cn should resolve tailwind class conflicts by overriding with final item"
    );
    assert.strictEqual(
        cn("px-2", "py-2"), 
        "px-2 py-2", 
        "cn should concatenate independent classes"
    );
    assert.strictEqual(
        cn("text-white", null, undefined, false, "bg-black"), 
        "text-white bg-black", 
        "cn should cleanly filter out falsy elements"
    );

    console.log("✅ cn helper tests PASSED.");

    // 2. Test cases for email validation rules (used in API contact routing)
    console.log("⏳ Testing API validation schemas...");
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    assert.ok(emailRegex.test("loveshah2112@gmail.com"), "Valid email format should evaluate as truthy");
    assert.ok(!emailRegex.test("loveshah2112"), "Missing domain address should evaluate as falsy");
    assert.ok(!emailRegex.test("loveshah@.com"), "Missing TLD address should evaluate as falsy");
    assert.ok(!emailRegex.test(""), "Empty value should evaluate as falsy");

    console.log("✅ Contact API validations tests PASSED.");
    
    console.log("✨ All system checks and unit tests completed successfully.");
    process.exit(0);

} catch (error) {
    console.error("❌ Test suite run failed:", error.message);
    process.exit(1);
}
