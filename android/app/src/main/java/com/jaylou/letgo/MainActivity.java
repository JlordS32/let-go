package com.jaylou.letgo;

import android.app.Activity;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.Display;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebView;

public class MainActivity extends Activity {
    private WebView web;
    private Ads ads;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        fast();
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#12183F"));
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setMediaPlaybackRequiresUserGesture(false);
        web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false);
        ads = new Ads(this, web);
        if (Build.VERSION.SDK_INT >= 29) web.addJavascriptInterface(new Phone(this, ads), "Phone");
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
        ads.start();
    }

    private void fast() {
        Display display = getWindowManager().getDefaultDisplay();
        Display.Mode now = display.getMode(), best = now;
        for (Display.Mode mode : display.getSupportedModes())
            if (mode.getPhysicalWidth() == now.getPhysicalWidth() && mode.getPhysicalHeight() == now.getPhysicalHeight() && mode.getRefreshRate() > best.getRefreshRate() && mode.getRefreshRate() < 125) best = mode;
        WindowManager.LayoutParams look = getWindow().getAttributes();
        look.preferredDisplayModeId = best.getModeId();
        getWindow().setAttributes(look);
    }

    @Override
    public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (focused) web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.goBack ? goBack() : false", handled -> { if (!"true".equals(handled)) finish(); });
    }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }

    @Override
    protected void onDestroy() { ads.close(); web.destroy(); super.onDestroy(); }
}
