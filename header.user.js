// ==UserScript==
// @name         Creature Player - Beta
// @namespace    http://tampermonkey.net/
// @version      24
// @description  Best way to watch creature kino.
// @author       heytherechat
// @downloadURL  https://github.com/heytherechat/player-release/raw/refs/heads/main/creaturePlayer-Release.user.js
// @updateURL    https://github.com/heytherechat/player-release/raw/refs/heads/main/header.user.js
// @match        *://*.twitch.tv/*
// @match        *://*.vaughn.live/*
// @match        *://*.angelthump.com/*
// @match        *://*.ok.ru/*
// @match        *://*.kick.com/*
// @match        *://*.rumble.com/*
// @include      *://creature.*
// @include      *://creature.*/
// @include      *://creature.*/*
// @run-at       document-start
// @grant        GM_addStyle
// @grant        GM_addElement
// @grant        GM_cookie
// @grant        GM_getResourceURL
// @grant        GM_getResourceText
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_openInTab
// @grant        unsafeWindow
// @connect      kick.com
// @connect      vaughnlive.com
// @connect      *.kick.com
// @connect      angelthump.com
// @connect      ok.ru
// @connect      workers.dev
// @connect      twitch.tv
// @connect      vaughn.live
// @connect      live-video.net
// @connect      vaughnsoft.net
// @connect      onrender.com
// @connect      localhost
// @connect      rumble.com
// @connect      rumble.cloud
// @connect      greasyfork.org
// @connect      github.com
// @connect      githubusercontent.com
// @connect      *
// @resource     MATERIAL_SYMBOLS_CSS https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block&icon_names=chat_bubble,chat_bubble_off,check,fast_forward,fullscreen,fullscreen_exit,info,live_tv,pause,person,pip,pip_exit,play_arrow,settings,sync,tv_gen,user_attributes,update,volume_down,volume_mute,volume_off,volume_up,width_wide
// @resource     KICK_LOGO https://i.postimg.cc/26Zwx3jc/kick-logo.png
// @resource     ANGELTHUMP_LOGO https://i.postimg.cc/9XBTHykD/d-TQ7J7-waifu2x-art-noise1-scale.png
// @resource     TWITCH_LOGO https://i.postimg.cc/tTx5z7RM/Twitch-Glitch-Logo-Purple.png
// @resource     OKRU_LOGO https://i.postimg.cc/XJC8gXNs/Ok-new-logo.png
// @resource     RUMBLE_LOGO https://i.postimg.cc/ydZPTW6p/rumble-green-symbol-logo-23374-512.png
// @resource     VAUGHN_LOGO https://i.postimg.cc/4d951n4F/vaughnlogo.png
// @resource     PLAYER_BUTTON https://i.postimg.cc/ZnfCBxtk/image.png
// @resource     OFFLINE_SCREEN_1 https://i.postimg.cc/66hRxCP4/offline1.jpg
// @resource     OFFLINE_SCREEN_2 https://i.postimg.cc/HWt51bN7/offline2.jpg
// ==/UserScript==
