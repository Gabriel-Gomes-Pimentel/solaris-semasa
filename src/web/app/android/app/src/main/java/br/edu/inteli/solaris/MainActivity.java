package br.edu.inteli.solaris;

import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getBridge().getWebView().addJavascriptInterface(new Barras(), "SolarisBarras");
    }

    /** O botão de tema do app pinta as barras do Android, que sozinhas só seguem o tema do celular. */
    private class Barras {

        @JavascriptInterface
        public void pintar(boolean escuro) {
            runOnUiThread(() -> {
                getWindow().setBackgroundDrawable(new ColorDrawable(escuro ? getColor(R.color.fundo_escuro) : Color.WHITE));
                WindowInsetsControllerCompat barras = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
                barras.setAppearanceLightStatusBars(!escuro);
                barras.setAppearanceLightNavigationBars(!escuro);
            });
        }
    }
}
