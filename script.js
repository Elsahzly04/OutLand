/* ==========================================================
   Outland - single JavaScript file for all pages
   1) Language switch (English / Arabic, with RTL)
   2) Cart counter + toast messages
   3) Mobile menu
   4) Forms: sign in, sign up, contact (validation)
   Note: this is a front-end demo. Accounts are kept in the
   browser (localStorage); a real shop needs a server.
   ========================================================== */

"use strict";

/* ---------------- 1) Translations ---------------- */
const I18N = {
  en: {
    skip: "Skip to main content",
    lang_btn: "العربية",
    nav_home: "Home",     nav_about: "About Us", nav_contact: "Contact Us", nav_signin: "Sign In", nav_signup: "Sign Up", nav_signout: "Sign Out",
    cart_label: "Cart",
    cart_summary: "Cart: {n} item(s) - total {t}",
    added: "Added to cart!",
    currency: "EGP",
    add_cart: "Add to cart",
    shop_now: "Shop now",
    breadcrumb_home: "Home",

    // home
                hero_cta2: "Join us for free",
    cat_title: "Shop by category",
                    feat_title: "Why choose Outland?",
    feat1_t: "Fast delivery", feat1_d: "Orders arrive within 2 to 4 days.",
    feat2_t: "Secure payment", feat2_d: "Pay online or when you receive your order.",
    feat3_t: "14-day returns", feat3_d: "Changed your mind? Return it easily.",
    feat4_t: "24/7 support", feat4_d: "Our team is always ready to help you.",
    media_title: "Meet Outland",
    media_sub: "Watch our short intro and listen to the music that plays in our stores.",
    video_h: "Our intro video",         no_video: "Your browser does not support the video tag.",
    no_audio: "Your browser does not support the audio tag.",

    // product pages
                                                    tag_new: "New", tag_best: "Best seller", tag_sale: "Sale",

    // about
    title_about: "About Us - Outland", about_h: "About Us", about_sub: "Who we are and what we believe in.",
    about_story_h: "Our story",
            about_mission_h: "Our mission",
        stat1: "Happy customers", stat2: "Products", stat3: "Cities served", stat4: "Years of experience",

    // contact
    title_contact: "Contact Us - Outland", contact_h: "Contact Us", contact_sub: "Questions, ideas or feedback? We would love to hear from you.",
    lbl_name: "Your name", lbl_email: "Email address", lbl_subject: "Subject", lbl_message: "Message",
    ph_name: "Ahmed Ali", ph_email: "you@example.com", ph_subject: "How can we help?", ph_message: "Write your message here...",
    send: "Send message",
    info_h: "Get in touch",
    info_addr: "12 Tahrir Street, Cairo, Egypt", info_phone: "+20 100 000 0000", info_mail: "support@outland.example",
    info_hours: "Sat - Thu, 9:00 AM - 9:00 PM",
    msg_contact_ok: "Thank you! Your message was sent. We will reply soon.",

    // sign in / up
    title_signin: "Sign In - Outland", signin_h: "Welcome back", signin_sub: "Sign in to your Outland account.",
    lbl_password: "Password", lbl_confirm: "Confirm password", lbl_remember: "Remember me",
    ph_password: "Your password",
    btn_signin: "Sign in", no_account: "Don't have an account?", signup_link: "Sign up",
    title_signup: "Sign Up - Outland", signup_h: "Create your account", signup_sub: "Join Outland and enjoy a faster checkout.",
    lbl_fullname: "Full name", lbl_phone: "Phone number (optional)", ph_phone: "01xxxxxxxxx", ph_newpass: "At least 8 characters",
    agree: "I agree to the terms and privacy policy.",
    btn_signup: "Create account", have_account: "Already have an account?", signin_link: "Sign in",
    str_weak: "Weak", str_ok: "Okay", str_strong: "Strong",

    // validation + messages
    err_required: "This field is required.",
    err_name: "Please enter at least 3 characters.",
    err_email: "Please enter a valid email address.",
    err_pass_len: "Password must be at least 8 characters with a letter and a number.",
    err_pass_match: "Passwords do not match.",
    err_agree: "You must agree to continue.",
    err_message: "Message must be at least 10 characters.",
    msg_signup_ok: "Account created! Redirecting to sign in...",
    msg_exists: "An account with this email already exists.",
    msg_signin_ok: "Welcome back, {name}! Redirecting...",
    msg_signin_bad: "Wrong email or password.",
    msg_signout: "You have signed out.",

    // footer
    f_about_h: "Outland",     f_links_h: "Quick links", f_cat_h: "Categories", f_contact_h: "Contact",
    f_rights: "© {y} Outland. All rights reserved. (Student project)",
    // ---- Outdoor store content ----
    nav_clothing: "Apparel", nav_camping: "Camping Gear", nav_hiking: "Hiking & Packs",
    title_home: "Outland - Outdoor Clothing & Gear",
    hero_title: "Made for the <span>wild</span>",
    hero_text: "Wool sweaters, warm jackets, tents and trail gear built for cold mornings, long hikes and nights by the fire. Durable, repairable and priced fairly.",
    hero_cta1: "Explore apparel",
    cat_sub: "From the first layer to the last campsite, find what you need.",
    cat_clothing: "Apparel", cat_clothing_d: "Wool sweaters, fleece, down jackets and beanies for real cold.",
    cat_camping: "Camping Gear", cat_camping_d: "Tents, sleeping bags, stoves and lights for nights outside.",
    cat_hiking: "Hiking & Packs", cat_hiking_d: "Backpacks, boots, bottles and poles for the long trail.",
    video_d: "A short look at life outdoors with Outland.",
    audio_h: "Trail ambience", audio_d: "Calm background music for planning your next trip.",
    title_clothing: "Apparel - Outland", clothing_h: "Apparel", clothing_sub: "Layers that keep you warm, dry and comfortable outside.",
    title_camping: "Camping Gear - Outland", camping_h: "Camping Gear", camping_sub: "Everything you need to set up camp and stay comfortable.",
    title_hiking: "Hiking & Packs - Outland", hiking_h: "Hiking & Packs", hiking_sub: "Carry more, walk further and stay hydrated on the trail.",
    p_sweater: "Alaskan Wool Sweater", p_sweater_d: "Chunky cable-knit wool blend with a roll neck. Warm on frozen mornings.",
    p_fleece: "Mountain Fleece Jacket", p_fleece_d: "Soft, light and quick-drying mid layer with a chest pocket.",
    p_puffer: "Down Puffer Jacket", p_puffer_d: "Warm insulated jacket that packs small into its own pocket.",
    p_beanie: "Wool Beanie", p_beanie_d: "Ribbed wool hat with a soft lining and a pom-pom top.",
    p_tent: "2-Person Trail Tent", p_tent_d: "Light three-season tent that sets up in minutes.",
    p_sleeping: "Sleeping Bag (-5°C)", p_sleeping_d: "Warm mummy bag with a hood and a smooth two-way zip.",
    p_stove: "Compact Camp Stove", p_stove_d: "Small gas stove that boils water in under four minutes.",
    p_headlamp: "Rechargeable Headlamp", p_headlamp_d: "Bright, rain-resistant light with three modes and a USB-C port.",
    p_backpack: "40L Hiking Backpack", p_backpack_d: "Padded straps, rain cover and a pocket for your water bottle.",
    p_boots: "Waterproof Hiking Boots", p_boots_d: "Grippy sole and ankle support for rocky or wet trails.",
    p_bottle: "Insulated Steel Bottle", p_bottle_d: "Keeps drinks cold for 24 hours or hot for 12.",
    p_poles: "Trekking Poles (pair)", p_poles_d: "Adjustable aluminium poles that take weight off your knees.",
    about_story_p1: "Outland started in 2024 when three friends who spent every weekend outdoors could not find honest, long-lasting gear at a fair price. So we began selecting it ourselves.",
    about_story_p2: "Today we outfit hikers, campers and weekend adventurers across Egypt, and we test every product before we sell it.",
    about_mission_p: "To get more people outside with gear that lasts, is easy to repair and respects the places we love.",
    f_about_p: "Outdoor clothing and gear built to last, for people who love the wild.",
    title_cart: "Your Cart - Outland", cart_h: "Your cart", cart_sub: "Review your items before you order.",
    cart_empty_t: "Your cart is empty", cart_empty_d: "Add something from our shop and it will show up here.",
    cart_continue: "Continue shopping", cart_remove: "Remove", cart_clear: "Empty cart",
    cart_summary_h: "Order summary", cart_subtotal: "Subtotal", cart_shipping: "Shipping", cart_free: "Free", cart_total: "Total",
    cart_ship_note: "Free shipping on orders of {n} or more.", cart_checkout: "Place order",
    cart_plus: "Increase quantity", cart_minus: "Decrease quantity",
    cart_need_login: "Please sign in to place your order.",
    cart_ordered: "Thank you {name}! Your order was placed (demo, no real payment).",
        title_product: "Product - Outland", pd_related: "You may also like",
    pd_missing: "Sorry, we could not find this product.", pd_back_shop: "Back to the shop"
  },

  ar: {
    skip: "تخطَّ إلى المحتوى الرئيسي",
    lang_btn: "English",
    nav_home: "الرئيسية",     nav_about: "من نحن", nav_contact: "اتصل بنا", nav_signin: "تسجيل الدخول", nav_signup: "إنشاء حساب", nav_signout: "تسجيل الخروج",
    cart_label: "السلة",
    cart_summary: "السلة: {n} منتج - الإجمالي {t}",
    added: "تمت الإضافة إلى السلة!",
    currency: "ج.م",
    add_cart: "أضف إلى السلة",
    shop_now: "تسوق الآن",
    breadcrumb_home: "الرئيسية",

                hero_cta2: "انضم إلينا مجاناً",
    cat_title: "تسوق حسب القسم",
                    feat_title: "لماذا أوتلاند؟",
    feat1_t: "توصيل سريع", feat1_d: "تصلك الطلبات خلال 2 إلى 4 أيام.",
    feat2_t: "دفع آمن", feat2_d: "ادفع أونلاين أو عند الاستلام.",
    feat3_t: "إرجاع خلال 14 يوماً", feat3_d: "غيّرت رأيك؟ أرجع المنتج بسهولة.",
    feat4_t: "دعم على مدار الساعة", feat4_d: "فريقنا جاهز دائماً لمساعدتك.",
    media_title: "تعرّف على أوتلاند",
    media_sub: "شاهد مقدمتنا القصيرة واستمع إلى الموسيقى التي تُعزف في متاجرنا.",
    video_h: "فيديو التعريف",         no_video: "متصفحك لا يدعم تشغيل الفيديو.",
    no_audio: "متصفحك لا يدعم تشغيل الصوت.",

                                                    tag_new: "جديد", tag_best: "الأكثر مبيعاً", tag_sale: "تخفيض",

    title_about: "من نحن - أوتلاند", about_h: "من نحن", about_sub: "من نحن وما الذي نؤمن به.",
    about_story_h: "قصتنا",
            about_mission_h: "مهمتنا",
        stat1: "عميل سعيد", stat2: "منتج", stat3: "مدن نخدمها", stat4: "سنوات من الخبرة",

    title_contact: "اتصل بنا - أوتلاند", contact_h: "اتصل بنا", contact_sub: "عندك سؤال أو فكرة أو ملاحظة؟ يسعدنا أن نسمع منك.",
    lbl_name: "الاسم", lbl_email: "البريد الإلكتروني", lbl_subject: "الموضوع", lbl_message: "الرسالة",
    ph_name: "أحمد علي", ph_email: "you@example.com", ph_subject: "كيف يمكننا مساعدتك؟", ph_message: "اكتب رسالتك هنا...",
    send: "إرسال الرسالة",
    info_h: "تواصل معنا",
    info_addr: "12 شارع التحرير، القاهرة، مصر", info_phone: "‎+20 100 000 0000", info_mail: "support@outland.example",
    info_hours: "السبت - الخميس، 9 ص - 9 م",
    msg_contact_ok: "شكراً لك! تم إرسال رسالتك وسنرد عليك قريباً.",

    title_signin: "تسجيل الدخول - أوتلاند", signin_h: "أهلاً بعودتك", signin_sub: "سجّل الدخول إلى حسابك في أوتلاند.",
    lbl_password: "كلمة المرور", lbl_confirm: "تأكيد كلمة المرور", lbl_remember: "تذكرني",
    ph_password: "كلمة المرور",
    btn_signin: "تسجيل الدخول", no_account: "ليس لديك حساب؟", signup_link: "أنشئ حساباً",
    title_signup: "إنشاء حساب - أوتلاند", signup_h: "أنشئ حسابك", signup_sub: "انضم إلى أوتلاند واستمتع بإتمام الشراء بسرعة.",
    lbl_fullname: "الاسم الكامل", lbl_phone: "رقم الهاتف (اختياري)", ph_phone: "01xxxxxxxxx", ph_newpass: "8 أحرف على الأقل",
    agree: "أوافق على الشروط وسياسة الخصوصية.",
    btn_signup: "إنشاء الحساب", have_account: "لديك حساب بالفعل؟", signin_link: "سجّل الدخول",
    str_weak: "ضعيفة", str_ok: "مقبولة", str_strong: "قوية",

    err_required: "هذا الحقل مطلوب.",
    err_name: "من فضلك اكتب 3 أحرف على الأقل.",
    err_email: "من فضلك اكتب بريداً إلكترونياً صحيحاً.",
    err_pass_len: "كلمة المرور يجب أن تكون 8 أحرف على الأقل وتحتوي على حرف ورقم.",
    err_pass_match: "كلمتا المرور غير متطابقتين.",
    err_agree: "يجب الموافقة للمتابعة.",
    err_message: "الرسالة يجب ألا تقل عن 10 أحرف.",
    msg_signup_ok: "تم إنشاء الحساب! جارٍ التحويل لتسجيل الدخول...",
    msg_exists: "يوجد حساب بهذا البريد بالفعل.",
    msg_signin_ok: "أهلاً بعودتك يا {name}! جارٍ التحويل...",
    msg_signin_bad: "البريد أو كلمة المرور غير صحيحة.",
    msg_signout: "تم تسجيل الخروج.",

    f_about_h: "أوتلاند",     f_links_h: "روابط سريعة", f_cat_h: "الأقسام", f_contact_h: "تواصل معنا",
    f_rights: "© {y} أوتلاند. جميع الحقوق محفوظة. (مشروع طلابي)",
    // ---- محتوى متجر المعدات الخارجية ----
    nav_clothing: "ملابس", nav_camping: "معدات التخييم", nav_hiking: "هايكنج وحقائب",
    title_home: "أوتلاند - ملابس ومعدات الهواء الطلق",
    hero_title: "صُنع <span>للبراري</span>",
    hero_text: "سويترات صوف وجاكيتات دافئة وخيام ومعدات رحلات للصباحات الباردة والمسارات الطويلة وليالي النار. متينة وقابلة للإصلاح وبسعر عادل.",
    hero_cta1: "اكتشف الملابس",
    cat_sub: "من الطبقة الأولى حتى آخر مخيم، ستجد ما تحتاجه.",
    cat_clothing: "ملابس", cat_clothing_d: "سويترات صوف وفليس وجاكيتات ريش وقبعات للبرد الحقيقي.",
    cat_camping: "معدات التخييم", cat_camping_d: "خيام وأكياس نوم وسخانات وإضاءة لليالي في العراء.",
    cat_hiking: "هايكنج وحقائب", cat_hiking_d: "حقائب ظهر وأحذية وزجاجات وعصي للمسار الطويل.",
    video_d: "نظرة سريعة على الحياة في الهواء الطلق مع أوتلاند.",
    audio_h: "أجواء المسار", audio_d: "موسيقى هادئة وأنت تخطط لرحلتك القادمة.",
    title_clothing: "ملابس - أوتلاند", clothing_h: "ملابس", clothing_sub: "طبقات تبقيك دافئاً وجافاً ومرتاحاً في الخارج.",
    title_camping: "معدات التخييم - أوتلاند", camping_h: "معدات التخييم", camping_sub: "كل ما تحتاجه لإقامة المخيم والراحة فيه.",
    title_hiking: "هايكنج وحقائب - أوتلاند", hiking_h: "هايكنج وحقائب", hiking_sub: "احمل أكثر وامشِ أبعد وابقَ مرتوياً على المسار.",
    p_sweater: "سويتر صوف ألاسكا", p_sweater_d: "صوف سميك بنقشة الضفائر ورقبة عالية. دافئ في الصباحات المتجمدة.",
    p_fleece: "جاكيت فليس جبلي", p_fleece_d: "طبقة وسطى ناعمة وخفيفة وسريعة الجفاف بجيب على الصدر.",
    p_puffer: "جاكيت ريش بافر", p_puffer_d: "جاكيت مبطن دافئ يُطوى بحجم صغير داخل جيبه.",
    p_beanie: "قبعة صوف", p_beanie_d: "قبعة صوف مضلعة ببطانة ناعمة وكرة في الأعلى.",
    p_tent: "خيمة مسارات لشخصين", p_tent_d: "خيمة خفيفة لثلاثة فصول تُنصب في دقائق.",
    p_sleeping: "كيس نوم (-5°م)", p_sleeping_d: "كيس نوم دافئ بغطاء رأس وسحاب سلس باتجاهين.",
    p_stove: "موقد تخييم صغير", p_stove_d: "موقد غاز صغير يغلي الماء في أقل من أربع دقائق.",
    p_headlamp: "كشاف رأس قابل للشحن", p_headlamp_d: "إضاءة قوية مقاومة للمطر بثلاثة أوضاع ومنفذ USB-C.",
    p_backpack: "حقيبة ظهر 40 لتراً", p_backpack_d: "أحزمة مبطنة وغطاء مطر وجيب لزجاجة الماء.",
    p_boots: "حذاء هايكنج مقاوم للماء", p_boots_d: "نعل ثابت وحماية للكاحل للمسارات الصخرية أو الرطبة.",
    p_bottle: "زجاجة ستانلس معزولة", p_bottle_d: "تحفظ المشروبات باردة 24 ساعة أو ساخنة 12 ساعة.",
    p_poles: "عصي مشي (زوج)", p_poles_d: "عصي ألومنيوم قابلة للتعديل تخفف الحمل عن ركبتيك.",
    about_story_p1: "بدأت أوتلاند عام 2024 حين لم يجد ثلاثة أصدقاء يقضون كل عطلة أسبوع في الطبيعة معدات صادقة تدوم طويلاً بسعر عادل، فبدأنا نختارها بأنفسنا.",
    about_story_p2: "واليوم نجهّز المتنزهين والمخيّمين ومحبي المغامرات في أنحاء مصر، ونجرّب كل منتج قبل أن نبيعه.",
    about_mission_p: "أن نخرج بعدد أكبر من الناس إلى الطبيعة بمعدات تدوم وسهلة الإصلاح وتحترم الأماكن التي نحبها.",
    f_about_p: "ملابس ومعدات للهواء الطلق صُنعت لتدوم، لمحبي البراري.",
    title_cart: "سلة المشتريات - أوتلاند", cart_h: "سلة المشتريات", cart_sub: "راجع منتجاتك قبل إتمام الطلب.",
    cart_empty_t: "سلتك فارغة", cart_empty_d: "أضف منتجاً من المتجر وسيظهر هنا.",
    cart_continue: "تابع التسوق", cart_remove: "حذف", cart_clear: "إفراغ السلة",
    cart_summary_h: "ملخص الطلب", cart_subtotal: "المجموع الفرعي", cart_shipping: "الشحن", cart_free: "مجاني", cart_total: "الإجمالي",
    cart_ship_note: "شحن مجاني للطلبات من {n} فأكثر.", cart_checkout: "إتمام الطلب",
    cart_plus: "زيادة الكمية", cart_minus: "تقليل الكمية",
    cart_need_login: "سجّل الدخول أولاً لإتمام الطلب.",
    cart_ordered: "شكراً يا {name}! تم تسجيل طلبك (تجربة، بدون دفع حقيقي).",
        title_product: "منتج - أوتلاند", pd_related: "قد يعجبك أيضاً",
    pd_missing: "عذراً، لم نجد هذا المنتج.", pd_back_shop: "العودة للمتجر"
  }
};

/* ---------------- Helpers ---------------- */
const store = {
  get(k, fallback) { try { const v = localStorage.getItem(k); return v === null ? fallback : v; } catch (e) { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
};
let currentLang = store.get("outland_lang", (navigator.language || "en").toLowerCase().startsWith("ar") ? "ar" : "en");
if (!I18N[currentLang]) currentLang = "en";

function t(key, vars) {
  let s = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.replace("{" + k + "}", vars[k]); });
  return s;
}

function formatPrice(n) {
  return Number(n).toLocaleString(currentLang === "ar" ? "ar-EG" : "en-US") + " " + t("currency");
}

let toastTimer;
function toast(msg) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------------- 2) Apply language ---------------- */
function applyLanguage(lang) {
  currentLang = lang;
  store.set("outland_lang", lang);
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n, el.dataset.i18nVars ? JSON.parse(el.dataset.i18nVars) : null); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-price]").forEach(el => { el.textContent = formatPrice(el.dataset.price); });
  document.querySelectorAll(".copyright-text").forEach(el => { el.textContent = t("f_rights", { y: new Date().getFullYear() }); });

  const btn = document.getElementById("langBtn");
  if (btn) btn.textContent = t("lang_btn");
    renderProduct();
  renderCart();
  updateAuthLink();
}

/* ---------------- Photos: use your own pictures if they exist ----------------
   Put a file named like the product (example: sweater.jpg) inside the images
   folder and the site uses it automatically instead of the drawing (.svg).   */
function upgradePhotos(root) {
  (root || document).querySelectorAll('img[src$=".svg"]').forEach(img => {
    const m = img.getAttribute("src").match(/^images\/([\w-]+)\.svg$/);
    if (!m) return;
    const exts = ["jpg", "png", "webp"];
    (function tryNext(i) {
      if (i >= exts.length) return;
      const url = "images/" + m[1] + "." + exts[i];
      const probe = new Image();
      probe.onload = () => { img.src = url; };
      probe.onerror = () => tryNext(i + 1);
      probe.src = url;
    })(0);
  });
}

/* ---------------- Cart ---------------- */
// Price list (EGP). Keep these equal to the prices written in the product pages.
const PRODUCTS = {
  sweater: 2400, fleece: 2100, puffer: 4200, beanie: 350,
  tent: 3800, sleeping: 2300, stove: 650, headlamp: 480,
  backpack: 2900, boots: 3300, bottle: 520, poles: 900
};
const FREE_SHIP = 2000, SHIP_COST = 60;

// The cart is a list like [{ id: "tent", qty: 2 }]
function getCart() {
  let raw;
  try { raw = JSON.parse(store.get("outland_cart", "[]")) || []; } catch (e) { raw = []; }
  const map = {};
  raw.forEach(i => { if (PRODUCTS[i.id]) map[i.id] = (map[i.id] || 0) + (Number(i.qty) || 1); });
  return Object.keys(map).map(id => ({ id: id, qty: map[id] }));
}
function saveCart(cart) {
  store.set("outland_cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
}
function cartItemsCount() { return getCart().reduce((n, i) => n + i.qty, 0); }
function cartSubtotal() { return getCart().reduce((n, i) => n + i.qty * PRODUCTS[i.id], 0); }
function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (el) el.textContent = cartItemsCount();
}
function addToCart(id, n) {
  n = n || 1;
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) item.qty += n; else cart.push({ id: id, qty: n });
  saveCart(cart);
}
function changeQty(id, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart(cart);
}
function removeItem(id) { saveCart(getCart().filter(i => i.id !== id)); }

function renderCart() {
  const list = document.getElementById("cartItems");
  if (!list) return;                      // not the cart page
  const cart = getCart();
  document.getElementById("cartEmpty").hidden = cart.length > 0;
  document.getElementById("cartFull").hidden = cart.length === 0;
  list.innerHTML = cart.map(i => `
    <div class="cart-row">
      <img src="images/${i.id}.svg" alt="${t("p_" + i.id)}" width="96" height="72">
      <div><h3>${t("p_" + i.id)}</h3><div class="unit">${formatPrice(PRODUCTS[i.id])}</div></div>
      <div class="cart-side">
        <div class="qty">
          <button type="button" data-act="dec" data-id="${i.id}" aria-label="${t("cart_minus")}">−</button>
          <span>${i.qty}</span>
          <button type="button" data-act="inc" data-id="${i.id}" aria-label="${t("cart_plus")}">+</button>
        </div>
        <strong>${formatPrice(i.qty * PRODUCTS[i.id])}</strong>
        <button type="button" class="link-btn" data-act="del" data-id="${i.id}">${t("cart_remove")}</button>
      </div>
    </div>`).join("");
  upgradePhotos(list);
  const sub = cartSubtotal();
  const ship = sub >= FREE_SHIP ? 0 : SHIP_COST;
  document.getElementById("sumSub").textContent = formatPrice(sub);
  document.getElementById("sumShip").textContent = ship === 0 ? t("cart_free") : formatPrice(ship);
  document.getElementById("sumTotal").textContent = formatPrice(sub + ship);
  document.getElementById("shipNote").textContent = t("cart_ship_note", { n: formatPrice(FREE_SHIP) });
}

function setupCart() {
  document.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => { addToCart(btn.dataset.add); toast(t("added")); });
  });
  const cartBtn = document.getElementById("cartBtn");
  if (cartBtn) cartBtn.addEventListener("click", () => { window.location.href = "cart.html"; });

  const list = document.getElementById("cartItems");
  if (list) list.addEventListener("click", e => {
    const b = e.target.closest("button[data-act]");
    if (!b) return;
    if (b.dataset.act === "inc") changeQty(b.dataset.id, 1);
    else if (b.dataset.act === "dec") changeQty(b.dataset.id, -1);
    else removeItem(b.dataset.id);
  });
  const clearBtn = document.getElementById("clearBtn");
  if (clearBtn) clearBtn.addEventListener("click", () => saveCart([]));
  const checkout = document.getElementById("checkoutBtn");
  if (checkout) checkout.addEventListener("click", () => {
    const user = currentUser();
    if (!user) {
      toast(t("cart_need_login"));
      setTimeout(() => { window.location.href = "signin.html"; }, 1400);
      return;
    }
    saveCart([]);
    toast(t("cart_ordered", { name: user }));
  });
  updateCartCount();
}

/* ---------------- Product details page ---------------- */
const CATS = {
  clothing: ["sweater", "fleece", "puffer", "beanie"],
  camping: ["tent", "sleeping", "stove", "headlamp"],
  hiking: ["backpack", "boots", "bottle", "poles"]
};
let pdQty = 1;
function categoryOf(id) { return Object.keys(CATS).find(c => CATS[c].includes(id)); }

function renderProduct() {
  const box = document.getElementById("pdBox");
  if (!box) return;                        // not the product page
  const id = new URLSearchParams(window.location.search).get("id");
  const ok = !!PRODUCTS[id];
  box.hidden = !ok;
  document.getElementById("pdMissing").hidden = ok;
  document.getElementById("pdRelatedWrap").hidden = !ok;
  const crumb = document.getElementById("pdCrumb");
  if (!ok) { crumb.innerHTML = `<a href="index.html">${t("breadcrumb_home")}</a>`; return; }

  const cat = categoryOf(id);
  const name = t("p_" + id);
  document.title = name + " - Outland";
  crumb.innerHTML = `<a href="index.html">${t("breadcrumb_home")}</a> / <a href="${cat}.html">${t("nav_" + cat)}</a> / ${name}`;
  const img = document.getElementById("pdImg");
  img.src = "images/" + id + ".svg";
  img.alt = name;
  document.getElementById("pdName").textContent = name;
  document.getElementById("pdDesc").textContent = t("p_" + id + "_d");
  document.getElementById("pdPrice").textContent = formatPrice(PRODUCTS[id]);
  document.getElementById("pdQty").textContent = pdQty;
  upgradePhotos(box);

  const related = document.getElementById("pdRelated");
  related.innerHTML = CATS[cat].filter(x => x !== id).map(x => `
    <a class="card category-card" href="product.html?id=${x}">
      <img src="images/${x}.svg" alt="${t("p_" + x)}" width="600" height="450" loading="lazy">
      <div class="card-body"><h3>${t("p_" + x)}</h3><span class="price">${formatPrice(PRODUCTS[x])}</span></div>
    </a>`).join("");
  upgradePhotos(related);
}

function setupProduct() {
  const add = document.getElementById("pdAdd");
  if (!add) return;
  const getId = () => new URLSearchParams(window.location.search).get("id");
  document.getElementById("pdPlus").addEventListener("click", () => {
    pdQty = Math.min(pdQty + 1, 20);
    document.getElementById("pdQty").textContent = pdQty;
  });
  document.getElementById("pdMinus").addEventListener("click", () => {
    pdQty = Math.max(pdQty - 1, 1);
    document.getElementById("pdQty").textContent = pdQty;
  });
  add.addEventListener("click", () => {
    if (PRODUCTS[getId()]) { addToCart(getId(), pdQty); toast(t("added")); }
  });
}

// On the shop pages: make each product's picture and name a link to its page
function setupCardLinks() {
  document.querySelectorAll(".card").forEach(card => {
    const btn = card.querySelector("[data-add]");
    const img = card.querySelector("img");
    const h3 = card.querySelector("h3[data-i18n]");
    if (!btn || !img || !h3) return;
    const link = "product.html?id=" + btn.dataset.add;
    const a1 = document.createElement("a");
    a1.href = link;
    img.parentNode.insertBefore(a1, img);
    a1.appendChild(img);
    const a2 = document.createElement("a");
    a2.href = link;
    a2.dataset.i18n = h3.dataset.i18n;
    h3.removeAttribute("data-i18n");
    h3.appendChild(a2);
  });
}

/* ---------------- Auth state in nav ---------------- */
function currentUser() { return store.get("outland_session", null); }
function updateAuthLink() {
  const link = document.getElementById("authLink");
  if (!link) return;
  const user = currentUser();
  if (user) { link.dataset.i18n = "nav_signout"; link.textContent = t("nav_signout"); link.href = "#"; }
  else { link.dataset.i18n = "nav_signin"; link.textContent = t("nav_signin"); link.href = "signin.html"; }
}
function setupAuthLink() {
  const link = document.getElementById("authLink");
  if (!link) return;
  link.addEventListener("click", e => {
    if (currentUser()) {
      e.preventDefault();
      store.del("outland_session");
      updateAuthLink();
      toast(t("msg_signout"));
    }
  });
}

/* ---------------- 3) Mobile menu ---------------- */
function setupMenu() {
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

/* ---------------- 4) Forms ---------------- */
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setError(input, key) {
  const field = input.closest(".field") || input.closest(".checkbox").parentElement;
  const err = field.querySelector(".error");
  if (key) {
    field.classList.add("invalid"); input.setAttribute("aria-invalid", "true");
    if (err) { err.dataset.i18n = key; err.textContent = t(key); }
  } else {
    field.classList.remove("invalid"); input.removeAttribute("aria-invalid");
    if (err) { delete err.dataset.i18n; err.textContent = ""; }
  }
  return !key;
}
function showMsg(form, type, key, vars) {
  const box = form.querySelector(".form-msg");
  if (!box) return;
  box.className = "form-msg show " + type;
  box.dataset.i18n = key;
  box.dataset.i18nVars = vars ? JSON.stringify(vars) : "";
  if (!vars) delete box.dataset.i18nVars;
  box.innerHTML = "";
  box.textContent = t(key, vars);
}

async function hash(text) {
  try {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    }
  } catch (e) { /* fall through */ }
  return btoa(unescape(encodeURIComponent(text)));
}
function getUsers() { try { return JSON.parse(store.get("outland_users", "[]")) || []; } catch (e) { return []; } }

function checks(form) {
  return {
    name(v) { return v.trim().length < 3 ? (v.trim() ? "err_name" : "err_required") : null; },
    email(v) { return !v.trim() ? "err_required" : (emailRe.test(v.trim()) ? null : "err_email"); },
    password(v) { return !v ? "err_required" : (v.length >= 8 && /[A-Za-z؀-ۿ]/.test(v) && /\d/.test(v) ? null : "err_pass_len"); },
    confirm(v) { const p = form.elements.password; return !v ? "err_required" : (p && v === p.value ? null : "err_pass_match"); },
    subject(v) { return v.trim() ? null : "err_required"; },
    message(v) { return !v.trim() ? "err_required" : (v.trim().length < 10 ? "err_message" : null); },
    agree(_, el) { return el.checked ? null : "err_agree"; }
  };
}
function validateForm(form) {
  const rules = checks(form);
  let ok = true;
  Object.keys(rules).forEach(name => {
    const el = form.elements[name];
    if (!el) return;
    let res = rules[name](el.value, el);
    // On the sign-in form we only require the password, we don't judge its format
    if (form.id === "signinForm" && name === "password") res = el.value ? null : "err_required";
    if (!setError(el, res)) ok = false;
  });
  return ok;
}
function liveValidate(form) {
  const rules = checks(form);
  Array.from(form.elements).forEach(el => {
    if (!el.name || !rules[el.name]) return;
    const run = () => {
      if (form.id === "signinForm" && el.name === "password") return setError(el, el.value ? null : "err_required");
      return setError(el, rules[el.name](el.value, el));
    };
    el.addEventListener("blur", run);
    el.addEventListener("input", () => { if (el.closest(".invalid")) run(); });
    if (el.type === "checkbox") el.addEventListener("change", () => setError(el, rules.agree("", el)));
  });
}

function setupStrength(form) {
  const pass = form.elements.password; const bar = form.querySelector(".strength span"); const label = form.querySelector(".strength-label");
  if (!pass || !bar || !label) return;
  pass.addEventListener("input", () => {
    const v = pass.value; let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const pct = v ? Math.max(25, score * 25) : 0;
    bar.style.width = pct + "%";
    bar.style.background = score <= 1 ? "#c0392b" : score <= 2 ? "#e08e0b" : "#1a7f4b";
    const key = !v ? "" : score <= 1 ? "str_weak" : score <= 2 ? "str_ok" : "str_strong";
    label.dataset.i18n = key; label.textContent = key ? t(key) : "";
  });
}

function setupForms() {
  const signup = document.getElementById("signupForm");
  const signin = document.getElementById("signinForm");
  const contact = document.getElementById("contactForm");

  if (signup) {
    liveValidate(signup); setupStrength(signup);
    signup.addEventListener("submit", async e => {
      e.preventDefault();
      if (!validateForm(signup)) return;
      const email = signup.elements.email.value.trim().toLowerCase();
      const users = getUsers();
      if (users.some(u => u.email === email)) { showMsg(signup, "bad", "msg_exists"); return; }
      users.push({ name: signup.elements.name.value.trim(), email, pass: await hash(signup.elements.password.value) });
      store.set("outland_users", JSON.stringify(users));
      showMsg(signup, "ok", "msg_signup_ok");
      setTimeout(() => { window.location.href = "signin.html"; }, 1500);
    });
  }

  if (signin) {
    liveValidate(signin);
    signin.addEventListener("submit", async e => {
      e.preventDefault();
      if (!validateForm(signin)) return;
      const email = signin.elements.email.value.trim().toLowerCase();
      const pass = await hash(signin.elements.password.value);
      const user = getUsers().find(u => u.email === email && u.pass === pass);
      if (!user) { showMsg(signin, "bad", "msg_signin_bad"); return; }
      store.set("outland_session", user.name);
      showMsg(signin, "ok", "msg_signin_ok", { name: user.name });
      setTimeout(() => { window.location.href = "index.html"; }, 1400);
    });
  }

  if (contact) {
    liveValidate(contact);
    contact.addEventListener("submit", e => {
      e.preventDefault();
      if (!validateForm(contact)) return;
      showMsg(contact, "ok", "msg_contact_ok");
      contact.reset();
    });
  }
}

/* ---------------- Start ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  const langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.addEventListener("click", () => applyLanguage(currentLang === "ar" ? "en" : "ar"));
  setupMenu();
  setupAuthLink();
  setupCart();
    setupProduct();
  setupCardLinks();
  setupForms();
  applyLanguage(currentLang);
  upgradePhotos(document);
});
