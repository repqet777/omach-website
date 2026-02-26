/**
 * Omach 官网 · 中英切换
 * 使用：在 HTML 中为需要翻译的文本加上 data-i18n="key"，如 data-i18n="nav.home"
 */
var OMACH_LANG = {
	zh: {
		nav: {
			home: '首页',
			releases: '最新发行',
			tour: '演出信息',
			shop: '官方商店',
			news: '新闻资讯',
			about: '关于厂牌'
		},
		announcement: '公告 · 新专辑与演出动态请关注微博与公众号',
		hero: {
			line1: 'Friction + Collision = New Art',
			line2: '摩擦＋碰撞＝新的艺术',
			line3: 'OMACH 欧玛奇 · 音乐文化厂牌'
		},
		section: {
			releases: '最新发行',
			releasesDesc: '厂牌发行作品 · 试听入口',
			moreReleases: '更多作品试听 →',
			tour: '演出信息',
			tourDesc: '即将上演 · 过往回顾',
			shop: '官方商店',
			shopDesc: '限量周边 · 淘宝店铺',
			news: '新闻资讯',
			newsDesc: '厂牌动态 · 媒体报道',
			about: '关于厂牌',
			aboutDesc: 'WE ARE OMACH · 摩擦＋碰撞＝新的艺术',
			contact: '联系',
			contactDesc: '品牌统一联系方式',
			partnership: '合作与商务',
			partnershipDesc: '演出预订 · 品牌合作 · 加入我们',
			moreShop: '更多'
		},
		btn: {
			listen: '试听',
			taobao: '前往淘宝',
			taobaoShop: '淘宝店铺',
			contactUs: '联系我们',
			contactBelow: '统一联系方式见下方',
			send: '发送'
		},
		form: {
			name: '您的姓名',
			nameLabel: '姓名',
			email: 'your@email.com',
			message: '合作意向、演出咨询、产品订购等',
			messageLabel: '留言',
			note: '表单暂无后端，可直接发邮件至 olala@foxmail.com。'
		},
		contact: {
			title: '联系与社交媒体',
			emailLabel: '合作 / 演出 / 商务',
			weibo: '微博 · Omach文化',
			instagram: 'Instagram · Omach.culture',
			taobao: '淘宝店铺 · koala777.taobao.com',
			netease: '网易云音乐',
			neteaseLabel: '试听厂牌作品',
			publicAccount: '公众平台：Omach品牌 · 演出与上新推送',
			formNote: '我们会尽快回复。'
		},
		footer: 'Copyright © 2015–2025 Omach 欧玛奇文化 · 摩擦＋碰撞＝新的艺术',
		eventBooking: '演出预订 / 场地合作',
		eventBookingDesc: '演出预订 · 场地合作',
		modal: {
			listenOn: '试听平台',
			qq: 'QQ音乐',
			netease: '网易云音乐',
			apple: 'Apple Music',
			qishui: '汽水音乐',
			spotify: 'Spotify',
			youtube: 'YouTube Music',
			deezer: 'Deezer',
			amazon: 'Amazon Music'
		}
	},
	en: {
		nav: {
			home: 'HOME',
			releases: 'RELEASES',
			tour: 'TOUR',
			shop: 'SHOP',
			news: 'NEWS',
			about: 'ABOUT'
		},
		announcement: 'News · Follow us on Weibo & WeChat for new releases and tour dates.',
		hero: {
			line1: 'Friction + Collision = New Art',
			line2: '摩擦＋碰撞＝新的艺术',
			line3: 'OMACH · Music & Culture Label'
		},
		section: {
			releases: 'RELEASES',
			releasesDesc: 'Label releases · Listen',
			moreReleases: 'More releases →',
			tour: 'TOUR',
			tourDesc: 'Upcoming & past events',
			shop: 'SHOP',
			shopDesc: 'Limited merch · Taobao store',
			news: 'NEWS',
			newsDesc: 'Label news · Media',
			about: 'ABOUT',
			aboutDesc: 'WE ARE OMACH · Friction + Collision = New Art',
			contact: 'CONTACT',
			contactDesc: 'Get in touch',
			partnership: 'PARTNERSHIP',
			partnershipDesc: 'Booking · Brand collaboration · Join us',
			moreShop: 'More'
		},
		btn: {
			listen: 'Listen',
			taobao: 'Taobao',
			taobaoShop: 'Taobao Store',
			contactUs: 'Contact',
			contactBelow: 'Contact & social links below',
			send: 'Send'
		},
		form: {
			name: 'Your name',
			nameLabel: 'Name',
			email: 'your@email.com',
			message: 'Booking, collaboration, orders...',
			messageLabel: 'Message',
			note: 'Form has no backend. Email us at olala@foxmail.com.'
		},
		contact: {
			title: 'Contact & Social',
			emailLabel: 'Booking / Business',
			weibo: 'Weibo · Omach文化',
			instagram: 'Instagram · Omach.culture',
			taobao: 'Taobao · koala777.taobao.com',
			netease: 'Netease Cloud Music',
			neteaseLabel: 'Listen to our releases',
			publicAccount: 'WeChat: Omach 品牌 · Updates & tour',
			formNote: 'We will get back to you soon.'
		},
		modal: {
			listenOn: 'Listen on',
			qq: 'QQ Music',
			netease: 'Netease',
			apple: 'Apple Music',
			qishui: 'Qishui',
			spotify: 'Spotify',
			youtube: 'YouTube Music',
			deezer: 'Deezer',
			amazon: 'Amazon Music'
		},
		footer: '© 2015–2025 Omach · Friction + Collision = New Art',
		eventBooking: 'Booking / Venue collaboration',
		eventBookingDesc: 'Concerts, festivals, events. WeChat or email for inquiries.'
	}
};

function getLang() {
	try {
		return localStorage.getItem('omach_lang') || 'zh';
	} catch (e) {
		return 'zh';
	}
}

function setLang(lang) {
	try {
		localStorage.setItem('omach_lang', lang);
	} catch (e) {}
	applyLang(lang);
	updateLangSwitcher(lang);
	if (typeof document.dispatchEvent === 'function') {
		document.dispatchEvent(new CustomEvent('omach:lang', { detail: { lang: lang } }));
	}
}

function applyLang(lang) {
	var L = OMACH_LANG[lang] || OMACH_LANG.zh;
	var doc = document;

	function text(el, key) {
		if (!el || !key) return;
		var keys = key.split('.');
		var v = L;
		for (var i = 0; i < keys.length; i++) v = v[keys[i]];
		if (typeof v === 'string') el.textContent = v;
	}

	function attr(el, attrName, key) {
		if (!el || !key) return;
		var keys = key.split('.');
		var v = L;
		for (var i = 0; i < keys.length; i++) v = v[keys[i]];
		if (typeof v === 'string') el.setAttribute(attrName, v);
	}

	doc.querySelectorAll('[data-i18n]').forEach(function(el) {
		text(el, el.getAttribute('data-i18n'));
	});
	doc.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
		attr(el, 'placeholder', el.getAttribute('data-i18n-placeholder'));
	});

	// Hero typed strings (update sub-elements for typed.js)
	var subs = doc.querySelectorAll('.sub-element');
	if (subs.length >= 3 && L.hero) {
		subs[0].textContent = L.hero.line1;
		subs[1].textContent = L.hero.line2;
		subs[2].textContent = L.hero.line3;
	}

	// HTML lang
	doc.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
	if (doc.body) {
		doc.body.classList.remove('lang-zh', 'lang-en');
		doc.body.classList.add('lang-' + lang);
	}
}

function updateLangSwitcher(lang) {
	document.querySelectorAll('.lang-switcher [data-lang]').forEach(function(el) {
		el.classList.toggle('active', el.getAttribute('data-lang') === lang);
	});
}

document.addEventListener('DOMContentLoaded', function() {
	var current = getLang();
	applyLang(current);
	updateLangSwitcher(current);

	document.querySelectorAll('.lang-switcher [data-lang]').forEach(function(el) {
		el.addEventListener('click', function(e) {
			e.preventDefault();
			setLang(el.getAttribute('data-lang'));
		});
	});
});
