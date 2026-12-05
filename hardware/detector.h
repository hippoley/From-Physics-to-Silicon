#ifndef SIGNAL_DETECTOR_H
#define SIGNAL_DETECTOR_H
#include <stdint.h>
#include <stdbool.h>
typedef struct { int16_t ring[4]; uint8_t head; int32_t sum; uint32_t index; bool armed; } detector_t;
typedef struct { uint32_t index; int32_t sum; bool armed; bool event; } detector_record_t;
static inline void detector_reset(detector_t *d) { *d=(detector_t){.armed=true}; }
static inline detector_record_t detector_step(detector_t *d,int16_t v) {
 d->sum+=(int32_t)v-(int32_t)d->ring[d->head];
 d->ring[d->head]=v; d->head=(uint8_t)((d->head+1u)&3u);
 bool event=false;
 if(d->armed && d->sum>=1480){event=true;d->armed=false;}
 else if(!d->armed && d->sum<880)d->armed=true;
 return (detector_record_t){d->index++,d->sum,d->armed,event};
}
#endif
