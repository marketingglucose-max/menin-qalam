// Тау бедері: көтерілу мен өзен торы -> миллиондаған су тамшысы -> 40 градустан тік беткейдің сырғуы.
// Құру: clang -Ofast -march=native -o erosion erosion.c -lm -lpthread && ./erosion ../tau.js preview.pgm   (бір рет есептеледі, ойын дайын файлды оқиды)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <pthread.h>
#include <time.h>
static double now(){struct timespec t;clock_gettime(CLOCK_MONOTONIC,&t);return t.tv_sec+t.tv_nsec*1e-9;}
#define TK(n) fprintf(stderr,"%s %.1f\n",n,now()-T0)
#define K 2
#define OW 704
#define OH 320
#define W (OW*K)
#define H (OH*K)
#define CELL (1.6/K)
static float h[H][W],flow[H][W],tmp[H][W];
static double hs(int x,int y){unsigned n=x*374761393u+y*668265263u;n=(n^(n>>13))*1274126177u;n^=n>>16;return n/4294967295.0;}
static double vn(double x,double y){int i=floor(x),j=floor(y);double f=x-i,g=y-j;f=f*f*f*(f*(f*6-15)+10);g=g*g*g*(g*(g*6-15)+10);return (hs(i,j)*(1-f)+hs(i+1,j)*f)*(1-g)+(hs(i,j+1)*(1-f)+hs(i+1,j+1)*f)*g;}
typedef unsigned long long U;static double rn(U*r){*r^=*r<<13;*r^=*r>>7;*r^=*r<<17;return (*r>>11)*(1.0/9007199254740992.0);}
static double sm(double a,double b,double x){x=(x-a)/(b-a);if(x<0)x=0;if(x>1)x=1;return x*x*(3-2*x);}
static double ridge(double x,double y){double a=.5,s=0,w=1;for(int o=0;o<6;o++){double n=1-fabs(vn(x,y)*2-1);n*=n;s+=n*a*w;w=n*1.7;if(w>1)w=1;double X=x*1.62+y*1.21+7.3,Y=-x*1.21+y*1.62+3.1;x=X;y=Y;a*=.5;}return s;}
static void*drops(void*A){
  const int R=2;int bn=0,bx[64],by[64];float bw[64],bs=0;for(int y=-R;y<=R;y++)for(int x=-R;x<=R;x++){float l=sqrtf(x*x+y*y);if(l<R){bx[bn]=x;by[bn]=y;bw[bn]=R-l;bs+=R-l;bn++;}}for(int i=0;i<bn;i++)bw[i]/=bs;
  long N=((long*)A)[1];U r=88172645463325252ull*(2*((long*)A)[0]+3);for(long n=0;n<N;n++){double px=R+1+rn(&r)*(W-2*R-3),py=R+1+rn(&r)*(H-2*R-3),dx=0,dy=0,sp=1,wa=1,se=0;
    for(int t=0;t<60;t++){int x=px,y=py;double u=px-x,w=py-y,a=h[y][x],b=h[y][x+1],e=h[y+1][x],f=h[y+1][x+1],gx=(b-a)*(1-w)+(f-e)*w,gy=(e-a)*(1-u)+(f-b)*u,ho=(a*(1-u)+b*u)*(1-w)+(e*(1-u)+f*u)*w;
      dx=dx*.08-gx*.92;dy=dy*.08-gy*.92;double l=sqrt(dx*dx+dy*dy);if(l<1e-6)break;dx/=l;dy/=l;px+=dx;py+=dy;if(px<R+1||py<24||px>W-R-3||py>H-R-3)break;
      int X=px,Y=py;double U=px-X,V=py-Y,hn=(h[Y][X]*(1-U)+h[Y][X+1]*U)*(1-V)+(h[Y+1][X]*(1-U)+h[Y+1][X+1]*U)*V,dh=hn-ho;flow[y][x]+=wa;
      double cap=fmax(-dh,.003)*sp*wa*1.8*(py<60?(py-24)/36:1);if(se>cap||dh>0){double q=dh>0?fmin(dh,se):(se-cap)*.12;se-=q;h[y][x]+=q*(1-u)*(1-w);h[y][x+1]+=q*u*(1-w);h[y+1][x]+=q*(1-u)*w;h[y+1][x+1]+=q*u*w;}
      else{double q=fmin((cap-se)*.12,-dh);for(int i=0;i<bn;i++)h[y+by[i]][x+bx[i]]-=q*bw[i];se+=q;}
      sp=sqrt(fmax(0,sp*sp-dh*4));if(sp>4)sp=4;wa*=.982;}}
  return 0;}
// 1-кезең: көтерілген тауды өзен торы тіледі (ағын күшінің заңы). Су әр ұяшықтан қала жағына дейін жол табады, жинаған суы мол жер тереңірек кесіледі.
#define SN (OW*OH)
static float z0[SN],up[SN],ar[SN];static int rc[SN],st[SN];static char vis[SN];
typedef struct{float h;int i;}Q;static Q hp[SN+8];static int hn;
static void push(float h,int i){int k=++hn;while(k>1&&hp[k/2].h>h){hp[k]=hp[k/2];k/=2;}hp[k].h=h;hp[k].i=i;}
static Q pop(){Q r=hp[1],l=hp[hn--];int k=1;while(k*2<=hn){int c=k*2;if(c<hn&&hp[c+1].h<hp[c].h)c++;if(hp[c].h>=l.h)break;hp[k]=hp[c];k=c;}hp[k]=l;return r;}
static float cub(float a,float b,float c,float d,float t){return b+.5f*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));}
static void valleys(){for(int i=0;i<SN;i++){double x=(i%OW-OW/2)*1.6,d=(i/OW)*1.6;double b=vn(x*.0062+3,d*.0062+8)*.62+vn(x*.015+1,d*.015)*.28+vn(x*.04,d*.04)*.1;up[i]=sm(6,190,d)*(.16+1.5*b*b)*(.75+.5*sm(120,420,d))+.012;z0[i]=vn(x*.05,d*.05)*2+hs(i%OW,i/OW)*.6;}
  for(int it=0;it<60;it++){memset(vis,0,SN);hn=0;for(int i=0;i<OW;i++){vis[i]=1;rc[i]=i;push(0,i);z0[i]=0;}int n=0;
    while(hn){Q q=pop();int i=q.i;st[n++]=i;int x=i%OW,y=i/OW;for(int b=-1;b<=1;b++)for(int a=-1;a<=1;a++)if(a||b){int X=x+a,Y=y+b;if(X<0||Y<0||X>=OW||Y>=OH)continue;int k=Y*OW+X;if(vis[k])continue;vis[k]=1;rc[k]=i;float e=z0[k];push(e>q.h?e:q.h+1e-4f,k);}}
    for(int i=0;i<SN;i++)ar[i]=1;for(int m=n-1;m>0;m--){int i=st[m];if(rc[i]!=i)ar[rc[i]]+=ar[i];}
    double dt=2.2,K0=.05;for(int m=0;m<n;m++){int i=st[m],r=rc[i];if(r==i)continue;int dx=abs(i%OW-r%OW)+abs(i/OW-r/OW);double L=dx==2?1.414:1,F=K0*dt*pow(ar[i],.46)/L,h1=(z0[i]+dt*up[i]+F*z0[r])/(1+F),mx=z0[r]+1.6*L*(.72+.34*hs(i%OW/3,i/OW/3));z0[i]=h1>mx?mx:h1;}
    // топырақтың баяу жылжуы жоталарды жұмсартады
    if(it%6==5){static float t[SN];memcpy(t,z0,sizeof t);for(int y=1;y<OH-1;y++)for(int x=1;x<OW-1;x++){int i=y*OW+x;z0[i]+=.07f*(t[i-1]+t[i+1]+t[i-OW]+t[i+OW]-4*t[i]);}}}
  float mx=0;for(int i=0;i<SN;i++)if(z0[i]>mx)mx=z0[i];fprintf(stderr,"peak %.1f\n",mx);double sc=140/mx;
  for(int j=0;j<H;j++)for(int i=0;i<W;i++){double u=(double)i/K,w=(double)j/K;int x=u,y=w;float t=u-x,s=w-y,c[4];for(int b=0;b<4;b++){int Y=y+b-1;Y=Y<0?0:Y>=OH?OH-1:Y;float p[4];for(int a=0;a<4;a++){int X=x+a-1;X=X<0?0:X>=OW?OW-1:X;p[a]=z0[Y*OW+X];}c[b]=cub(p[0],p[1],p[2],p[3],t);}
    double e=cub(c[0],c[1],c[2],c[3],s)*sc,n=(vn(i*.21,j*.21)-.5)*1.5+(vn(i*.5+9,j*.5)-.5)*.7;h[j][i]=(e+n*sm(2,30,e))/CELL;}}
int main(int c,char**v){
  double T0=now();
  // z қатары 0 — қала жағы, соңғысы — алыс шың
  valleys();
  TK("noise");long N=c>3?atol(v[3]):2000000;pthread_t th[8];static long ar[8][2];for(int i=0;i<8;i++){ar[i][0]=i;ar[i][1]=N/8;pthread_create(&th[i],0,drops,ar[i]);}for(int i=0;i<8;i++)pthread_join(th[i],0);
  TK("drops");
  // топырақ сырғуы: 40 градустан тік жерден төменгі көршіге түседі
  double T=tan(40*M_PI/180);int IT=c>4?atoi(v[4]):30;for(int it=0;it<IT;it++){memset(tmp,0,sizeof tmp);for(int j=1;j<H-1;j++)for(int i=1;i<W-1;i++){double m=0;int a=0,b=0;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)if(x||y){double L=(x&&y)?1.414:1,d=h[j][i]-h[j+y][i+x]-T*L;if(d>m){m=d;a=x;b=y;}}if(m>0){tmp[j][i]-=m*.22;tmp[j+b][i+a]+=m*.22;}}for(int j=0;j<H;j++)for(int i=0;i<W;i++)h[j][i]+=tmp[j][i];}
  TK("talus");
  // K*K орташа, 1/20 бірлік дәлдік, айырма кодтау
  static int o[OH][OW];static float fo[OH/2][OW/2];double mx=0,fm=0;for(int j=0;j<OH;j++)for(int i=0;i<OW;i++){double s=0;for(int y=0;y<K;y++)for(int x=0;x<K;x++){s+=h[j*K+y][i*K+x];fo[j/2][i/2]+=flow[j*K+y][i*K+x];}s=s/(K*K)*CELL;s*=sm(0,14,j*1.6);if(s>mx)mx=s;o[j][i]=lrint(s*20);}
  static unsigned char B[OW*OH*3];long n=0;for(int j=0;j<OH;j++)for(int i=0;i<OW;i++){int p=i&&j?o[j][i-1]+o[j-1][i]-o[j-1][i-1]:i?o[j][i-1]:j?o[j-1][i]:0,d=o[j][i]-p,z=d<0?-2*d-1:2*d;while(z>=128){B[n++]=(z&127)|128;z>>=7;}B[n++]=z;}long nh=n;
  for(int j=0;j<OH/2;j++)for(int i=0;i<OW/2;i+=2){int q[2];for(int k=0;k<2;k++){double f=log(1+fo[j][i+k]/16)*2.1;q[k]=f>15?15:f;}B[n++]=q[0]|q[1]<<4;}
  FILE*f=fopen(v[1],"w");fprintf(f,"'use strict';\n// Су эрозиясымен өңделген тау бедері (%d×%d, қадамы 1.6). Есептейтін бағдарлама: tools/erosion.c\nconst TAU8={w:%d,h:%d,s:1.6,n:%ld,d:'",OW,OH,OW,OH,nh);const char*A="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  for(long i=0;i<n;i+=3){unsigned t=B[i]<<16|(i+1<n?B[i+1]:0)<<8|(i+2<n?B[i+2]:0);fputc(A[t>>18],f);fputc(A[t>>12&63],f);fputc(i+1<n?A[t>>6&63]:'=',f);fputc(i+2<n?A[t&63]:'=',f);}fprintf(f,"'};\n");fclose(f);
  f=fopen(v[2],"wb");fprintf(f,"P5\n%d %d\n255\n",OW,OH);for(int j=OH-1;j>=0;j--)for(int i=0;i<OW;i++){double g=0,q=0;if(i&&j&&i<OW-1&&j<OH-1){g=(o[j][i-1]-o[j][i+1])/20./3.2;q=(o[j-1][i]-o[j+1][i])/20./3.2;}double l=(-.55*g-.5*q+.67)/sqrt(1+g*g+q*q);l=l<0?0:l;int z=l*225;fputc(z>255?255:z,f);}fclose(f);printf("max %.1f bytes %ld\n",mx,n);}
