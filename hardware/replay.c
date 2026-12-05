#include "detector.h"
#include <stdio.h>
#include <inttypes.h>
int main(void){
 detector_t d;detector_reset(&d);int v;
 while(scanf("%d",&v)==1){if(v<INT16_MIN||v>INT16_MAX)return 2;
 detector_record_t r=detector_step(&d,(int16_t)v);
 printf("%" PRIu32 " %" PRId32 " %d %d\n",r.index,r.sum,r.armed,r.event);
 }return 0;
}
