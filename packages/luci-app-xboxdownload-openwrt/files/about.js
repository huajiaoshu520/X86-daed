'use strict';
'require baseclass';

return baseclass.extend({
	render: async function(icon) {
		return E('div', {}, [
			E('img', { src: icon, alt: '', width: 48 }),
			E('h3', {}, 'Xbox 下载助手'),
			E('p', {}, '此版本随 X86-daed 固件发布，可通过更新固件或安装新版 IPK 升级。'),
			E('a', {
				href: 'https://github.com/Zachery-Liu/luci-app-xboxdownload-openwrt',
				target: '_blank',
				rel: 'noopener noreferrer'
			}, '上游项目')
		]);
	}
});
