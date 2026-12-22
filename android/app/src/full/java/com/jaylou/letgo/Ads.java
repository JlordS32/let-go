package com.jaylou.letgo;

import android.app.Activity;
import android.webkit.WebView;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.RequestConfiguration;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;

class Ads {
    private static final long RETRY = 45000;
    private final Activity activity;
    private final WebView web;
    private RewardedAd gift;
    private InterstitialAd pause;
    private volatile boolean giftReady;
    private volatile boolean pauseReady;
    private boolean earned;
    private boolean started;
    private boolean closed;

    Ads(Activity activity, WebView web) {
        this.activity = activity;
        this.web = web;
    }

    boolean ready(String kind) { return "gift".equals(kind) ? giftReady : pauseReady; }

    void start() {
        if (started) return;
        started = true;
        MobileAds.setRequestConfiguration(new RequestConfiguration.Builder().setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_PG).build());
        new Thread(() -> MobileAds.initialize(activity, status -> activity.runOnUiThread(() -> {
            loadGift();
            loadPause();
        }))).start();
    }

    void close() { closed = true; }

    void show(String kind) {
        if ("gift".equals(kind)) showGift();
        else showPause();
    }

    private void tell(String script) {
        if (!closed) web.evaluateJavascript(script, null);
    }

    private void done(boolean won) { tell("window.adDone && adDone(" + won + ")"); }

    private void loadGift() {
        if (closed) return;
        RewardedAd.load(activity, activity.getString(R.string.ad_gift), new AdRequest.Builder().build(), new RewardedAdLoadCallback() {
            @Override
            public void onAdLoaded(RewardedAd ad) {
                gift = ad;
                giftReady = true;
                tell("window.adReady && adReady()");
            }

            @Override
            public void onAdFailedToLoad(LoadAdError error) { web.postDelayed(Ads.this::loadGift, RETRY); }
        });
    }

    private void loadPause() {
        if (closed) return;
        InterstitialAd.load(activity, activity.getString(R.string.ad_pause), new AdRequest.Builder().build(), new InterstitialAdLoadCallback() {
            @Override
            public void onAdLoaded(InterstitialAd ad) {
                pause = ad;
                pauseReady = true;
            }

            @Override
            public void onAdFailedToLoad(LoadAdError error) { web.postDelayed(Ads.this::loadPause, RETRY); }
        });
    }

    private void showGift() {
        RewardedAd ad = gift;
        gift = null;
        giftReady = false;
        if (ad == null) {
            done(false);
            return;
        }
        earned = false;
        ad.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdDismissedFullScreenContent() {
                done(earned);
                loadGift();
            }

            @Override
            public void onAdFailedToShowFullScreenContent(AdError error) {
                done(false);
                loadGift();
            }
        });
        ad.show(activity, reward -> earned = true);
    }

    private void showPause() {
        InterstitialAd ad = pause;
        pause = null;
        pauseReady = false;
        if (ad == null) {
            done(false);
            return;
        }
        ad.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdDismissedFullScreenContent() {
                done(true);
                loadPause();
            }

            @Override
            public void onAdFailedToShowFullScreenContent(AdError error) {
                done(false);
                loadPause();
            }
        });
        ad.show(activity);
    }
}
