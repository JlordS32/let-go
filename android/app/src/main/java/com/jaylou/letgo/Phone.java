package com.jaylou.letgo;

import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.widget.Toast;
import java.io.OutputStream;

public class Phone {
    private final Activity activity;
    private final Ads ads;

    Phone(Activity activity, Ads ads) {
        this.activity = activity;
        this.ads = ads;
    }

    @JavascriptInterface
    public boolean hasAd(String kind) { return ads.ready(kind); }

    @JavascriptInterface
    public void showAd(String kind) { activity.runOnUiThread(() -> ads.show(kind)); }

    @JavascriptInterface
    public void pace(int rate) {
        activity.runOnUiThread(() -> {
            WindowManager.LayoutParams look = activity.getWindow().getAttributes();
            look.preferredDisplayModeId = 0;
            look.preferredRefreshRate = rate;
            activity.getWindow().setAttributes(look);
        });
    }

    @JavascriptInterface
    public void share(String data, String name) {
        try {
            ContentValues values = new ContentValues();
            values.put(MediaStore.Images.Media.DISPLAY_NAME, name);
            values.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
            values.put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/Let Go");
            Uri uri = activity.getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
            try (OutputStream out = activity.getContentResolver().openOutputStream(uri)) {
                out.write(Base64.decode(data, Base64.DEFAULT));
            }
            Intent send = new Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            activity.runOnUiThread(() -> activity.startActivity(Intent.createChooser(send, "Share your run")));
        } catch (Exception e) {
            activity.runOnUiThread(() -> Toast.makeText(activity, "Could not save the picture", Toast.LENGTH_SHORT).show());
        }
    }
}
