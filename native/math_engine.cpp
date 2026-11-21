// Compiled with Emscripten to WebAssembly.
// Exposes simple report/statistics helpers callable from JS.

#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
#else
#define EMSCRIPTEN_KEEPALIVE
#endif
#include <vector>
#include <numeric>
#include <cmath>

extern "C"
{

    EMSCRIPTEN_KEEPALIVE
    double sum(double *arr, int n)
    {
        double total = 0;
        for (int i = 0; i < n; ++i)
            total += arr[i];
        return total;
    }

    EMSCRIPTEN_KEEPALIVE
    double mean(double *arr, int n)
    {
        if (n == 0)
            return 0;
        return sum(arr, n) / n;
    }

    EMSCRIPTEN_KEEPALIVE
    double stdev(double *arr, int n)
    {
        if (n < 2)
            return 0;
        double m = mean(arr, n);
        double acc = 0;
        for (int i = 0; i < n; ++i)
            acc += (arr[i] - m) * (arr[i] - m);
        return std::sqrt(acc / (n - 1));
    }

    // Convert amount using a rate table (index: 0=ZAR,1=USD,2=EUR)
    EMSCRIPTEN_KEEPALIVE
    double convert(double amount, int from, int to, double zar_usd, double zar_eur)
    {
        double to_zar = 1.0;
        if (from == 1)
            to_zar = zar_usd;
        if (from == 2)
            to_zar = zar_eur;
        double zar = amount / (from == 0 ? 1.0 : to_zar);
        if (to == 0)
            return zar;
        if (to == 1)
            return zar / zar_usd;
        if (to == 2)
            return zar / zar_eur;
        return amount;
    }
}