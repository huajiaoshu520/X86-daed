include $(TOPDIR)/rules.mk

PKG_NAME:=luci-app-xboxdownload-openwrt
PKG_VERSION:=1.2.4
PKG_RELEASE:=3
PKG_SOURCE_VERSION:=0fb0dc9262f0b7155766d8f6024ce0b138068fce
PKG_SOURCE:=$(PKG_NAME)-$(PKG_SOURCE_VERSION).tar.gz
PKG_SOURCE_URL:=https://codeload.github.com/Zachery-Liu/$(PKG_NAME)/tar.gz
PKG_SOURCE_URL_FILE:=$(PKG_SOURCE_VERSION)
PKG_HASH:=d7258a3ba3b95305a2bc5576e5078ccdaae4ee130ff92eba17d1937d42bce4a8
PKG_BUILD_DIR:=$(BUILD_DIR)/$(PKG_NAME)-$(PKG_SOURCE_VERSION)
PKG_LICENSE:=AGPL-3.0-only
PKG_LICENSE_FILES:=LICENSE

include $(INCLUDE_DIR)/package.mk

define Package/$(PKG_NAME)
  SECTION:=luci
  CATEGORY:=LuCI
  SUBMENU:=3. Applications
  TITLE:=Xbox Download Helper
  URL:=https://github.com/Zachery-Liu/luci-app-xboxdownload-openwrt
  PKGARCH:=all
  DEPENDS:=+luci-base +dnsmasq-full +uhttpd +firewall4 +curl +ca-bundle +uclient-fetch +flock
endef

define Package/$(PKG_NAME)/description
  Per-device Xbox download CDN selection and HTTP redirects.
endef

define Build/Compile
endef

SERVICE:=xboxdownload_openwrt
DATA:=usr/share/$(SERVICE)
ASSETS:=$(SERVICE)_$(PKG_SOURCE_VERSION)
XBOXDOWNLOAD_MENU:=usr/share/luci/menu.d/luci-app-$(SERVICE).json

define Package/$(PKG_NAME)/install
	$(CP) $(PKG_BUILD_DIR)/package/root/. $(1)/
	chmod 0755 $(1)/etc/init.d/$(SERVICE) $(1)/usr/libexec/rpcd/$(SERVICE) \
		$(1)/$(DATA)/http/cgi-bin/redirect $(1)/$(DATA)/supervise
	$(INSTALL_DIR) $(1)/lib/upgrade/keep.d
	printf '%s\n' /etc/config/$(SERVICE) /etc/$(SERVICE)/ > $(1)/lib/upgrade/keep.d/$(PKG_NAME)
	$(INSTALL_BIN) $(PKG_BUILD_DIR)/package/post-install $(1)/$(DATA)/post-install
	$(INSTALL_BIN) $(PKG_BUILD_DIR)/package/pre-deinstall $(1)/$(DATA)/pre-deinstall
	$(INSTALL_BIN) ./files/update $(1)/$(DATA)/update
	$(INSTALL_DATA) $(PKG_BUILD_DIR)/docs/assets/logo.svg $(1)/www/luci-static/resources/$(SERVICE)/logo.svg
	$(INSTALL_DATA) ./files/about.js $(1)/www/luci-static/resources/$(SERVICE)/about.js
	mv $(1)/www/luci-static/resources/$(SERVICE) $(1)/www/luci-static/resources/$(ASSETS)
	sed -e "s/'require $(SERVICE)\\./'require $(ASSETS)./" -e "s|'$(SERVICE)/|'$(ASSETS)/|" \
		$(1)/www/luci-static/resources/view/$(SERVICE).js > $(1)/www/luci-static/resources/view/$(ASSETS).js
	rm $(1)/www/luci-static/resources/view/$(SERVICE).js
	sed 's/"path": "$(SERVICE)"/"path": "$(ASSETS)"/' $(1)/$(XBOXDOWNLOAD_MENU) > $(1)/$(XBOXDOWNLOAD_MENU).tmp
	mv $(1)/$(XBOXDOWNLOAD_MENU).tmp $(1)/$(XBOXDOWNLOAD_MENU)
endef

define Package/$(PKG_NAME)/conffiles
/etc/config/$(SERVICE)
endef

define Package/$(PKG_NAME)/postinst
#!/bin/sh
[ -z "$$IPKG_INSTROOT" ] || exit 0
exec /$(DATA)/post-install
endef

define Package/$(PKG_NAME)/prerm
#!/bin/sh
[ -z "$$IPKG_INSTROOT" ] || exit 0
/$(DATA)/pre-deinstall
endef

$(eval $(call BuildPackage,$(PKG_NAME)))
