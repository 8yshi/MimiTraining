/* OneSignal 用の Service Worker。
   スコープを /push/ に分けてあるので、オフラインキャッシュ用の /sw.js とは
   別々に登録され、互いに干渉しません。
   （index.html の PUSH_CONFIG.serviceWorkerScope と対応しています）        */
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
