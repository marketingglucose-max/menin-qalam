// Қар көшкіні: материалдық нүктелер әдісі (MLS-MPM, қардың пластикалық моделі). Баурай бойымен сырғыған қабаттың қимасы есептеліп, ойынға алдын пішіні ғана жазылады.
// clang -Ofast -o mpm mpm.c -lm && ./mpm ../lavina.js
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define NX 384
#define NY 64
#define NP 9000
#define FR 72
#define CO 96
typedef struct{float x,y,vx,vy,F[4],C[4],J;}P;static P p[NP];static float g[NX][NY][3];
static float rn(){return rand()/(float)RAND_MAX;}
int main(int c,char**v){const float dx=1.f/128,inv=128,dt=1e-4f,E=220,nu=.2f,mu0=E/(2*(1+nu)),la0=E*nu/((1+nu)*(1-2*nu)),vol=dx*dx*.39f,mass=vol*1.f;
  for(int i=0;i<NP;i++){p[i]=(P){.06f+rn()*.62f,.035f+rn()*.11f*1.f,0,0,{1,0,0,1},{0},1};if(p[i].y>.035f+.11f*(1-pow(fabs(p[i].x-.37f)/.33f,4)))i--;}
  static float H[FR][CO];int sub=128;float mxh=0;
  for(int f=0;f<FR;f++){for(int s=0;s<sub;s++){memset(g,0,sizeof g);
      for(int i=0;i<NP;i++){P*q=p+i;int bx=q->x*inv-.5f,by=q->y*inv-.5f;float fx=q->x*inv-bx,fy=q->y*inv-by,w[3][2]={{.5f*(1.5f-fx)*(1.5f-fx),.5f*(1.5f-fy)*(1.5f-fy)},{.75f-(fx-1)*(fx-1),.75f-(fy-1)*(fy-1)},{.5f*(fx-.5f)*(fx-.5f),.5f*(fy-.5f)*(fy-.5f)}};
        float h=exp(4*(1-q->J));if(h>12)h=12;float mu=mu0*h,la=la0*h,*F=q->F,J=F[0]*F[3]-F[1]*F[2],a=F[0]+F[3],b=F[2]-F[1],d=sqrt(a*a+b*b)+1e-9f,R0=a/d,R1=-b/d;
        // P F^T = 2mu (F-R) F^T + la (J-1) J
        float A0=F[0]-R0,A1=F[1]-R1,A2=F[2]+R1,A3=F[3]-R0,k=-dt*vol*4*inv*inv,S0=2*mu*(A0*F[0]+A1*F[1])+la*(J-1)*J,S1=2*mu*(A0*F[2]+A1*F[3]),S2=2*mu*(A2*F[0]+A3*F[1]),S3=2*mu*(A2*F[2]+A3*F[3])+la*(J-1)*J;
        float M0=k*S0+mass*q->C[0],M1=k*S1+mass*q->C[1],M2=k*S2+mass*q->C[2],M3=k*S3+mass*q->C[3];
        for(int X=0;X<3;X++)for(int Y=0;Y<3;Y++){float DX=(X-fx)*dx,DY=(Y-fy)*dx,W=w[X][0]*w[Y][1],*G=g[bx+X][by+Y];G[0]+=W*(mass*q->vx+M0*DX+M1*DY);G[1]+=W*(mass*q->vy+M2*DX+M3*DY);G[2]+=W*mass;}}
      for(int i=0;i<NX;i++){float X=i*dx,an=(42-38*fmin(1,X/2.5f))*.01745f,gx=26*sin(an),gy=-26*cos(an);for(int j=0;j<NY;j++){float*G=g[i][j];if(G[2]<=0)continue;G[0]=G[0]/G[2]+dt*gx;G[1]=G[1]/G[2]+dt*gy;if(j<4){float n=-G[1];if(n>0){float fr=.32f*n;G[0]=G[0]>fr?G[0]-fr:G[0]<-fr?G[0]+fr:0;G[1]=0;}}if(i<3&&G[0]<0||i>NX-5)G[0]=0;if(j>NY-4&&G[1]>0)G[1]=0;}}
      for(int i=0;i<NP;i++){P*q=p+i;int bx=q->x*inv-.5f,by=q->y*inv-.5f;float fx=q->x*inv-bx,fy=q->y*inv-by,w[3][2]={{.5f*(1.5f-fx)*(1.5f-fx),.5f*(1.5f-fy)*(1.5f-fy)},{.75f-(fx-1)*(fx-1),.75f-(fy-1)*(fy-1)},{.5f*(fx-.5f)*(fx-.5f),.5f*(fy-.5f)*(fy-.5f)}},vx=0,vy=0,C[4]={0};
        for(int X=0;X<3;X++)for(int Y=0;Y<3;Y++){float DX=X-fx,DY=Y-fy,W=w[X][0]*w[Y][1],*G=g[bx+X][by+Y];vx+=W*G[0];vy+=W*G[1];C[0]+=4*inv*W*G[0]*DX;C[1]+=4*inv*W*G[0]*DY;C[2]+=4*inv*W*G[1]*DX;C[3]+=4*inv*W*G[1]*DY;}
        q->vx=vx;q->vy=vy;memcpy(q->C,C,sizeof C);q->x+=dt*vx;q->y+=dt*vy;if(q->x<3*dx)q->x=3*dx;if(q->x>(NX-5)*dx)q->x=(NX-5)*dx;if(q->y<3*dx)q->y=3*dx;if(q->y>(NY-5)*dx)q->y=(NY-5)*dx;
        float*F=q->F,a=(1+dt*C[0])*F[0]+dt*C[1]*F[2],b=(1+dt*C[0])*F[1]+dt*C[1]*F[3],e=dt*C[2]*F[0]+(1+dt*C[3])*F[2],d=dt*C[2]*F[1]+(1+dt*C[3])*F[3];
        // 2x2 SVD, созылу мен сығылу шегінен асса — қар үгітіледі
        float E1=(a+d)*.5f,F1=(a-d)*.5f,G1=(e+b)*.5f,H1=(e-b)*.5f,Q=sqrt(E1*E1+H1*H1),R=sqrt(F1*F1+G1*G1),s1=Q+R,s2=Q-R,a1=atan2(G1,F1),a2=atan2(H1,E1),t=(a2-a1)*.5f,ph=(a2+a1)*.5f,Jo=a*d-b*e;
        s1=fmin(1.0045f,fmax(.965f,s1));s2=fmin(1.0045f,fmax(.965f,s2));float cp=cos(ph),sp=sin(ph),ct=cos(t),st=sin(t);F[0]=cp*s1*ct-sp*s2*st;F[1]=-cp*s1*st-sp*s2*ct;F[2]=sp*s1*ct+cp*s2*st;F[3]=-sp*s1*st+cp*s2*ct;F[0]=cp*s1*ct+(-sp)*s2*st;q->J=fmin(20,fmax(.6f,q->J*Jo/(s1*s2)));}}
    float cnt[CO]={0};for(int i=0;i<NP;i++){int k=p[i].x/(NX*dx)*CO;if(k>=0&&k<CO)cnt[k]+=vol/(NX*dx/CO)*1.f;}for(int k=0;k<CO;k++){H[f][k]=cnt[k];if(cnt[k]>mxh)mxh=cnt[k];}}
  float fr0=0;FILE*o=fopen(v[1],"w");fprintf(o,"'use strict';\n// Қар көшкінінің алдын ала есептелген қимасы (tools/mpm.c): %d кадр, баурай бойымен %d баған\nconst LAV8={f:%d,n:%d,d:'",FR,CO,FR,CO);for(int f=0;f<FR;f++)for(int k=0;k<CO;k++)fputc(40+(int)(fmin(1,H[f][k]/mxh)*50.9f),o);fprintf(o,"'};\n");fclose(o);
  for(int f=0;f<FR;f+=10){int a=0,b=0;float s=0;for(int k=0;k<CO;k++){s+=H[f][k];if(H[f][k]>.004){if(!a)a=k;b=k;}}printf("f%d tail %d front %d mass %.3f max %.3f\n",f,a,b,s,mxh);}}
