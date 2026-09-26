package com.gradilearn.sswtest;

import android.Manifest;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private static final int PERMISSION_REQUEST_AUDIO = 9001;
    private PermissionRequest pendingWebPermissionRequest;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // PENTING: Capacitor TIDAK otomatis meng-grant permintaan getUserMedia()
        // (mic/kamera) dari halaman web ke WebView-nya sendiri, walau
        // android.permission.RECORD_AUDIO sudah dideklarasikan di
        // AndroidManifest.xml -- itu cuma mengizinkan APP untuk *bisa* minta
        // izin ke Android. WebChromeClient khusus ini yang menjembatani
        // permintaan izin dari JS (onPermissionRequest) ke sistem izin
        // runtime Android yang sesungguhnya.
        this.bridge.getWebView().setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> {
                    boolean needsAudio = false;
                    for (String resource : request.getResources()) {
                        if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(resource)) {
                            needsAudio = true;
                            break;
                        }
                    }

                    if (!needsAudio) {
                        // Bukan permintaan mic (mis. kamera) -- izinkan langsung
                        request.grant(request.getResources());
                        return;
                    }

                    if (ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.RECORD_AUDIO)
                            == PackageManager.PERMISSION_GRANTED) {
                        request.grant(request.getResources());
                    } else {
                        // Izin runtime Android belum pernah diberikan -- tampilkan
                        // dialog izin native, hasilnya ditangani di
                        // onRequestPermissionsResult() di bawah.
                        pendingWebPermissionRequest = request;
                        ActivityCompat.requestPermissions(
                            MainActivity.this,
                            new String[]{ Manifest.permission.RECORD_AUDIO },
                            PERMISSION_REQUEST_AUDIO
                        );
                    }
                });
            }
        });
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);

        if (requestCode == PERMISSION_REQUEST_AUDIO && pendingWebPermissionRequest != null) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                pendingWebPermissionRequest.grant(pendingWebPermissionRequest.getResources());
            } else {
                pendingWebPermissionRequest.deny();
            }
            pendingWebPermissionRequest = null;
        }
    }
}