#include "detector.h"
#include "vectors.h"
#include <stdio.h>
#include <inttypes.h>
/* Target smoke test only. No ADC, real-time sampling, or sensor claims. */
void app_main(void) {
    detector_t d;
    detector_reset(&d);
    puts("SIGNAL_HUNTER_BEGIN v1");
    for (unsigned i=0;i<sizeof(samples)/sizeof(samples[0]);++i) {
        detector_record_t r=detector_step(&d,samples[i]);
        printf("RECORD %" PRIu32 " %" PRId32 " %d %d\n",r.index,r.sum,r.armed,r.event);
    }
    puts("SIGNAL_HUNTER_END");
}
