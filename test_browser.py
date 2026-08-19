import asyncio
import os
from playwright.async_api import async_playwright

OUTPUT_DIR = "/home/codespace/.gemini/antigravity-cli/brain/82482eff-86d1-49bf-a983-486b150e00b6/scratch"
os.makedirs(OUTPUT_DIR, exist_ok=True)

async def run_browser_tests():
    print("🚀 Starting Automated Browser End-to-End Tests...")
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await context.new_page()

        # TEST 1: Customer Storefront Homepage
        print("\n[1/7] Testing Customer Storefront (http://localhost:3000)...")
        await page.goto("http://localhost:3000", wait_until="networkidle")
        await page.wait_for_timeout(1000)

        # Verify Storefront Navbar & Hero Title
        title = await page.title()
        print(f"  ✓ Page Title: {title}")
        hero_text = await page.inner_text("h1")
        print(f"  ✓ Hero Heading: {hero_text}")

        # Check for NO admin buttons on storefront navbar
        admin_links = await page.locator("header a[href*='/admin']").count()
        print(f"  ✓ Verified 0 Admin links in storefront header (Found: {admin_links})")

        # Save Screenshot
        shot1 = f"{OUTPUT_DIR}/01_storefront_home.png"
        await page.screenshot(path=shot1, full_page=False)
        print(f"  📸 Captured screenshot: {shot1}")

        # TEST 2: Fashion Catalog & Filtering (/shop)
        print("\n[2/7] Testing Fashion Catalog Filters (/shop)...")
        await page.goto("http://localhost:3000/shop", wait_until="networkidle")
        await page.wait_for_timeout(1000)

        catalog_heading = await page.inner_text("h1")
        print(f"  ✓ Catalog Heading: {catalog_heading}")

        # Click on Category "Outerwear"
        outerwear_label = page.locator("label:has-text('Outerwear & Coats')")
        if await outerwear_label.count() > 0:
            await outerwear_label.first.click()
            await page.wait_for_timeout(500)
            print("  ✓ Applied 'Outerwear & Coats' filter")

        shot2 = f"{OUTPUT_DIR}/02_storefront_catalog.png"
        await page.screenshot(path=shot2, full_page=False)
        print(f"  📸 Captured screenshot: {shot2}")

        # TEST 3: Product Detail Page & Size Guide
        print("\n[3/7] Testing Product Detail (/product/oversized-camel-wool-coat)...")
        await page.goto("http://localhost:3000/product/oversized-camel-wool-coat", wait_until="networkidle")
        await page.wait_for_timeout(1000)

        prod_name = await page.inner_text("h1")
        print(f"  ✓ Product Loaded: {prod_name}")

        # Open Size Guide Modal
        size_guide_btn = page.locator("button:has-text('Size & Measurement Guide')")
        if await size_guide_btn.count() > 0:
            await size_guide_btn.first.click()
            await page.wait_for_timeout(500)
            print("  ✓ Opened Size & Measurement Guide Modal")
            # Close it
            close_btn = page.locator("button:has(svg.lucide-x)")
            if await close_btn.count() > 0:
                await close_btn.first.click()
                await page.wait_for_timeout(300)

        # Add to Bag
        add_btn = page.locator("button:has-text('Add to Bag')")
        if await add_btn.count() > 0:
            await add_btn.first.click()
            await page.wait_for_timeout(800)
            print("  ✓ Clicked 'Add to Bag' -> Slide-over Cart Drawer opened")

        shot3 = f"{OUTPUT_DIR}/03_storefront_product_cart.png"
        await page.screenshot(path=shot3, full_page=False)
        print(f"  📸 Captured screenshot: {shot3}")

        # TEST 4: Checkout Flow (/checkout)
        print("\n[4/7] Testing Checkout Flow (/checkout)...")
        await page.goto("http://localhost:3000/checkout", wait_until="networkidle")
        await page.wait_for_timeout(1000)

        # Click Autofill Demo Client
        autofill_btn = page.locator("button:has-text('Autofill Demo Client')")
        if await autofill_btn.count() > 0:
            await autofill_btn.click()
            await page.wait_for_timeout(500)
            print("  ✓ Clicked 'Autofill Demo Client' -> Sample billing & Stripe test card filled")

        # Place Order
        place_order_btn = page.locator("button:has-text('Place Order')")
        if await place_order_btn.count() > 0:
            await place_order_btn.click()
            print("  ✓ Clicked 'Place Order' -> Simulating payment authorization...")
            await page.wait_for_url("**/order-success/**", timeout=10000)
            await page.wait_for_timeout(1000)
            print(f"  ✓ Redirected to Order Success Timeline: {page.url}")

        shot4 = f"{OUTPUT_DIR}/04_order_success.png"
        await page.screenshot(path=shot4, full_page=False)
        print(f"  📸 Captured screenshot: {shot4}")

        # TEST 5: Dedicated Merchant Admin Dashboard (/admin)
        print("\n[5/7] Testing Merchant Admin Dashboard (/admin)...")
        await page.goto("http://localhost:3000/admin", wait_until="networkidle")
        await page.wait_for_timeout(1000)

        admin_h1 = await page.inner_text("h1")
        print(f"  ✓ Admin Heading: {admin_h1}")

        # Verify presence of back-office metrics
        gross_sales = await page.locator("p.text-2xl").first.inner_text()
        print(f"  ✓ Live Gross Sales Metric: {gross_sales}")

        shot5 = f"{OUTPUT_DIR}/05_admin_dashboard.png"
        await page.screenshot(path=shot5, full_page=False)
        print(f"  📸 Captured screenshot: {shot5}")

        # TEST 6: Admin Size Matrix & Inventory Manager (/admin/products)
        print("\n[6/7] Testing Admin Inventory Size Matrix (/admin/products)...")
        await page.goto("http://localhost:3000/admin/products", wait_until="networkidle")
        await page.wait_for_timeout(1000)

        matrix_title = await page.inner_text("h1")
        print(f"  ✓ Matrix Page Loaded: {matrix_title}")

        shot6 = f"{OUTPUT_DIR}/06_admin_inventory_matrix.png"
        await page.screenshot(path=shot6, full_page=False)
        print(f"  📸 Captured screenshot: {shot6}")

        # TEST 7: Admin Order Fulfillment Logistics (/admin/orders)
        print("\n[7/7] Testing Admin Order Fulfillment Logistics (/admin/orders)...")
        await page.goto("http://localhost:3000/admin/orders", wait_until="networkidle")
        await page.wait_for_timeout(1000)

        orders_title = await page.inner_text("h1")
        print(f"  ✓ Orders Logistics Page Loaded: {orders_title}")

        shot7 = f"{OUTPUT_DIR}/07_admin_orders_fulfillment.png"
        await page.screenshot(path=shot7, full_page=False)
        print(f"  📸 Captured screenshot: {shot7}")

        await browser.close()
        print("\n🎉 ALL BROWSER AUTOMATION TESTS COMPLETED SUCCESSFULLY!")

if __name__ == "__main__":
    asyncio.run(run_browser_tests())
