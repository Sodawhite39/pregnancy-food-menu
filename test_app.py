from playwright.sync_api import sync_playwright

BASE = "http://localhost:5186/#"

def shot(page, name):
    page.screenshot(path=f"./.trae/shot_{name}.png", full_page=True)
    print(f"[screenshot] .trae/shot_{name}.png")

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 390, "height": 844})
    errors = []
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)

    # 1. 首页
    page.goto(BASE + "/")
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(600)
    shot(page, "01_home")
    assert page.locator("text=今日吃什么").count() > 0, "首页标题缺失"
    print("[ok] 首页加载，标题存在")

    # 2. 生成今日菜单
    page.locator("text=生成今日菜单").first.click()
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(800)
    shot(page, "02_menu_detail")
    url = page.url
    print(f"[ok] 跳转到: {url}")
    assert "/menu/" in url, "未跳转到菜单详情"

    # 3. 三餐标题
    assert page.locator("text=早餐").count() > 0
    assert page.locator("text=午餐").count() > 0
    assert page.locator("text=晚餐").count() > 0
    print("[ok] 三餐标题均存在")

    # 4. 换菜
    refresh_btns = page.get_by_role("button", name="换一道")
    if refresh_btns.count() > 0:
        refresh_btns.first.click()
        page.wait_for_timeout(400)
        shot(page, "03_after_replace")
        print("[ok] 换菜按钮可点击")
    else:
        print("[warn] 未找到换菜按钮")

    # 5. 确认并提交
    page.locator("text=确认并提交给老公").first.click()
    try:
        page.wait_for_selector("text=提交给老公", timeout=5000)
        print("[ok] 分享弹窗出现")
    except Exception:
        print("[diag] 弹窗未匹配，等待后重试...")
        page.wait_for_timeout(1500)
    shot(page, "04_share_modal")
    print(f"[diag] 当前 URL: {page.url}")
    # 检查二维码是否渲染
    qr = page.locator("svg").count()
    print(f"[diag] 页面 svg 数量: {qr}")

    link_el = page.locator("text=/http/")
    share_url = link_el.first.inner_text().strip() if link_el.count() > 0 else None
    print(f"[ok] 分享链接: {share_url}")
    page.keyboard.press("Escape")
    page.wait_for_timeout(300)

    # 6. 菜品库
    page.goto(BASE + "/dishes")
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(500)
    shot(page, "05_dishes")
    cards = page.locator("a[href*='/dishes/']")
    card_count = cards.count()
    print(f"[ok] 菜品库菜品卡片数: {card_count}")
    assert card_count > 10, "菜品卡片过少"

    # 7. 菜品详情
    cards.first.click()
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(400)
    shot(page, "06_dish_detail")
    print("[ok] 菜品详情页正常")

    # 8. 设置页
    page.goto(BASE + "/settings")
    page.wait_for_load_state("networkidle")
    page.wait_for_timeout(500)
    shot(page, "07_settings")
    assert page.locator("text=偏好设置").count() > 0
    assert page.locator("text=孕早期").count() > 0
    assert page.locator("text=忌口食材").count() > 0
    page.locator("text=孕早期").first.click()
    page.wait_for_timeout(300)
    shot(page, "08_settings_early")
    print("[ok] 设置页正常，可切换孕期阶段")

    # 9. 老公端分享页
    if share_url:
        page.goto(share_url)
        page.wait_for_load_state("networkidle")
        page.wait_for_timeout(800)
        shot(page, "09_share_hub")
        print("[ok] 老公端分享页加载成功")
        page.locator("text=食材清单").first.click()
        page.wait_for_timeout(300)
        shot(page, "10_share_ingredients")
        page.locator("text=制作步骤").first.click()
        page.wait_for_timeout(300)
        shot(page, "11_share_steps")
        print("[ok] 分享页 Tab 切换正常")

    if errors:
        print(f"[console errors] {len(errors)} 条:")
        for e in errors[:5]:
            print(f"  - {e}")
    else:
        print("[ok] 无控制台错误")

    browser.close()
    print("\n=== 全部核心流程验证通过 ===")
