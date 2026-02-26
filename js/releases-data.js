/**
 * 作品/专辑数据 · 用于 release.html 与首页最新发行
 * 每项可补全：封面、介绍、曲目、各平台链接、主播放器 embed
 */
var OMACH_RELEASES = [
	{
		id: 0,
		cover: 'images/ep1.jpg',
		title: 'We Are The One',
		titleZh: 'We Are The One',
		artist: '楼兰盒子',
		artistEn: 'Loulan Box',
		meta: '专辑',
		metaEn: 'Album',
		year: '',
		description: '楼兰盒子专辑。七年并肩，带着纪录一切美好时光的作品踏上旅途。',
		descriptionEn: 'Loulan Box album.',
		tracks: [],
		embed: '',
		links: {
			qq: '',
			netease: 'https://music.163.com/',
			apple: '',
			qishui: '',
			spotify: '',
			youtube: '',
			deezer: '',
			amazon: ''
		}
	},
	{
		id: 1,
		cover: 'images/ep2.jpg',
		title: '单曲 / EP',
		titleZh: '单曲 / EP',
		artist: '楼兰盒子',
		artistEn: 'Loulan Box',
		meta: 'EP',
		metaEn: 'EP',
		year: '',
		description: '',
		descriptionEn: '',
		tracks: [],
		embed: '',
		links: {
			qq: '',
			netease: 'https://music.163.com/',
			apple: '',
			qishui: '',
			spotify: '',
			youtube: '',
			deezer: '',
			amazon: ''
		}
	}
];

/* 占位作品（id 2–9），用于首页多张卡片跳转，内容可后续在后台或本文件内补全 */
var i, placeholder;
for (i = 2; i <= 9; i++) {
	placeholder = {
		id: i,
		cover: 'images/ep1.jpg',
		title: '作品 ' + (i + 1),
		titleZh: '作品 ' + (i + 1),
		artist: '艺人名',
		artistEn: 'Artist',
		meta: '单曲',
		metaEn: 'Single',
		year: '',
		description: '',
		descriptionEn: '',
		tracks: [],
		embed: '',
		links: { qq: '', netease: 'https://music.163.com/', apple: '', qishui: '', spotify: '', youtube: '', deezer: '', amazon: '' }
	};
	OMACH_RELEASES.push(placeholder);
}
