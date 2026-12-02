import { FONT_D, FONT_B, SHADOW_LG } from "../../lib/theme";
import { O, glassPanel, sectionPad } from "../../lib/landingOcean";
import { planLive, popularPlanId, orderPlansPopularCenter, planListPrice, planDiscountPct, formatMoney } from "../../lib/constants";
import { Reveal } from "../Reveal";
import { ClipUp, OceanEyebrow, OceanTitle } from "./landingShared";

export function LandingPricing({ isMobile, isTab, w, user, cfg, lprice, goPlan, planBusy, planErr, billingFlag }) {
  return (
    <section id="pricing" style={{
      background:"transparent",
      padding:isMobile?sectionPad(true):isTab?"80px 24px":sectionPad(false),
      position:"relative",
      overflow:"hidden",
    }}>
      <div style={{maxWidth:1200,margin:"0 auto",width:"100%",boxSizing:"border-box",position:"relative",zIndex:1}}>
        <div style={{textAlign:"center",marginBottom:isMobile?28:40}}>
          <Reveal>
            <OceanEyebrow color={O.cyan}>SIMPLE PRICING</OceanEyebrow>
          </Reveal>
          <Reveal delay={60}>
            <OceanTitle isMobile={isMobile} style={{fontSize:isMobile?28:isTab?36:44}}>
              One monthly price. <span style={{color:O.cyan}}>No games.</span>
            </OceanTitle>
          </Reveal>
          <Reveal delay={100}>
            <p style={{fontSize:isMobile?15:16.5,color:O.sub,maxWidth:480,margin:"0 auto 18px",lineHeight:1.6}}>
              Choose the level of visibility and support that fits your business.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:isMobile?"10px 16px":"12px 22px"}}>
              {["No setup fees","Cancel anytime","Secure billing"].map(t=>(
                <div key={t} style={{display:"flex",alignItems:"center",gap:7,fontSize:13.5,fontWeight:700,color:O.sub}}>
                  <span style={{width:18,height:18,borderRadius:"50%",background:O.cyanSoft,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={O.cyan} strokeWidth="3" strokeLinecap="round"><path d="M20 6 9 17l-5-5"/></svg>
                  </span>
                  {t}
                </div>
              ))}
            </div>
          </Reveal>
          {billingFlag==="cancel"&&<div style={{marginTop:14,fontSize:13,color:O.amber,fontWeight:700}}>Checkout canceled — pick a plan whenever you're ready.</div>}
          {planErr&&<div style={{marginTop:14,fontSize:13,color:O.red,fontWeight:700}}>{planErr}</div>}
          {user&&!user.plan&&<div style={{marginTop:14,fontSize:13,color:O.brand,fontWeight:700}}>Open your dashboard to choose a plan and unlock listings, messages, and more.</div>}
        </div>

        {(()=>{
          const popularId=popularPlanId(cfg);
          const cards=orderPlansPopularCenter(
            [
              {id:"essentials",n:"Essentials Plan",tag:"GETTING STARTED",q:"10 LISTINGS / MONTH",f:["10 directory submissions monthly","NAP consistency management","Unauthorized edit protection","1 regular + 1 guidance call / billing period","AI search visibility","Live dashboard access"]},
              {id:"growth",n:"Growth Plan",tag:"GROWING BUSINESS",q:"20 LISTINGS / MONTH",f:["20 directory submissions monthly","Everything in Essentials Plan","BDM chat support (Messages)","2 regular + 1 guidance call / billing period","Expanded directory coverage","AI search visibility","Priority support"]},
              {id:"pro",n:"Pro Plan",tag:"MANAGED PRESENCE",q:"15 LISTINGS + GOOGLE PROFILE",f:["15 directory submissions every month","Google Business Profile management","BDM chat support (Messages)","3 regular + 1 guidance call / billing period","Monthly posts and Q&A","Dedicated manager","AI search visibility"]},
            ].map(pl=>({...pl,pop:pl.id===popularId})).filter(pl=>planLive(pl.id,cfg)),
            popularId,
          );

          // Stack on phone + iPad portrait; 3-up from ~900px (iPad landscape / desktop)
          // Middle “Most Popular” column gets a bit more width when 3 cards
          const hasFeatured=cards.some(c=>c.pop)&&!(user?.plan&&cards.find(c=>c.pop)?.id===user.plan);
          const gridCols=w<900
            ?"1fr"
            :cards.length===3&&hasFeatured
              ?"minmax(0,1fr) minmax(0,1.14fr) minmax(0,1fr)"
              :`repeat(${Math.max(cards.length,1)},minmax(0,1fr))`;

          return(<>
            <div style={{
              display:"grid",
              gridTemplateColumns:gridCols,
              gap:isMobile?18:isTab?20:22,
              alignItems:w<900?"stretch":"center",
              maxWidth:cards.length===1?400:cards.length===2?760:1140,
              margin:"0 auto",
            }}>
              {cards.map((pl,i)=>{
                const current=!!user?.plan&&user.plan===pl.id;
                const featured=pl.pop&&!current;
                const dark=featured;
                const checkC=dark?O.cyan:(pl.id==="pro"?O.brand:O.cyan);
                const tagBg=dark?"rgba(255,255,255,.12)":(pl.id==="pro"?O.violetSoft:O.glassStrong);
                const tagC=dark?"rgba(255,255,255,.85)":(pl.id==="pro"?O.violet:O.sub);
                const quotaBg=dark?O.cyanSoft:(pl.id==="pro"?O.violetSoft:O.glassStrong);
                const quotaC=dark?O.cyan:(pl.id==="pro"?O.violet:O.sub);

                return(
                  <ClipUp key={pl.id} delay={i*100} style={{height:"100%"}}>
                    <div style={{
                      position:"relative",
                      height:dark&&w>=900?"auto":"100%",
                      minHeight:dark?(isMobile?0:w>=900?560:520):undefined,
                      display:"flex",
                      flexDirection:"column",
                      background:dark
                        ?"linear-gradient(165deg,rgba(4,28,40,.95) 0%,rgba(8,40,56,.98) 55%,rgba(12,52,72,1) 100%)"
                        :glassPanel.background,
                      backdropFilter:glassPanel.backdropFilter,
                      WebkitBackdropFilter:glassPanel.WebkitBackdropFilter,
                      borderRadius:isMobile?22:28,
                      padding:dark
                        ?(isMobile?"32px 24px 26px":"40px 30px 30px")
                        :(isMobile?"28px 22px 22px":"32px 26px 24px"),
                      border:dark?`1px solid ${O.cyan}44`:`1px solid ${O.glassBorder}`,
                      boxShadow:dark?SHADOW_LG:"none",
                      marginTop:(current||pl.pop)?14:0,
                      boxSizing:"border-box",
                      zIndex:dark?2:1,
                    }}>
                      {current&&(
                        <div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",display:"inline-flex",alignItems:"center",gap:6,padding:"5px 14px",borderRadius:20,background:O.violetSoft,border:`1px solid ${O.violet}55`,fontSize:10.5,fontWeight:800,color:O.violet,letterSpacing:".4px",whiteSpace:"nowrap",zIndex:2}}>
                          <span style={{width:6,height:6,borderRadius:"50%",background:O.violet}}/>
                          YOUR CURRENT PLAN
                        </div>
                      )}
                      {!current&&pl.pop&&(
                        <div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",display:"inline-flex",alignItems:"center",gap:6,padding:"5px 14px",borderRadius:20,background:O.brand,color:"#031018",fontSize:10.5,fontWeight:800,letterSpacing:".4px",whiteSpace:"nowrap",zIndex:2,boxShadow:`0 8px 20px ${O.brandGlow}`}}>
                          <span style={{width:6,height:6,borderRadius:"50%",background:"#031018"}}/>
                          MOST POPULAR
                        </div>
                      )}

                      <div style={{display:"inline-flex",alignSelf:"flex-start",padding:"5px 11px",borderRadius:20,background:tagBg,color:tagC,fontSize:10.5,fontWeight:800,letterSpacing:".45px",marginBottom:14}}>
                        {pl.tag}
                      </div>
                      <h3 style={{fontFamily:FONT_D,fontSize:isMobile?24:26,fontWeight:800,margin:"0 0 8px",letterSpacing:"-.5px",color:"#fff"}}>{pl.n}</h3>
                      <div style={{marginBottom:14}}>
                        {(()=>{const was=planListPrice(pl.id,cfg);if(was==null)return null;return(
                          <div style={{marginBottom:6,display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                            <span style={{fontSize:16,fontWeight:600,textDecoration:"line-through",color:O.faint}}>${formatMoney(was)}</span>
                            <span style={{fontSize:11,fontWeight:800,letterSpacing:".3px",padding:"3px 8px",borderRadius:20,background:O.cyanSoft,color:O.cyan}}>{planDiscountPct(pl.id,cfg)}% OFF</span>
                          </div>
                        );})()}
                        <span style={{fontFamily:FONT_D,fontSize:isMobile?42:48,fontWeight:800,letterSpacing:"-2px",color:"#fff"}}>${lprice(pl.id)}</span>
                        <span style={{fontSize:15,fontWeight:600,color:O.faint}}> /month</span>
                      </div>
                      <div style={{display:"inline-flex",alignSelf:"flex-start",padding:"6px 12px",borderRadius:20,background:quotaBg,color:quotaC,fontSize:11,fontWeight:800,letterSpacing:".35px",marginBottom:20}}>
                        {pl.q}
                      </div>

                      <div style={{flex:1,marginBottom:20}}>
                        {pl.f.map(f=>(
                          <div key={f} style={{display:"flex",gap:10,marginBottom:12,alignItems:"flex-start"}}>
                            <span style={{width:18,height:18,borderRadius:"50%",background:dark?O.cyanSoft:(pl.id==="pro"?O.brandSoft:O.cyanSoft),display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={checkC} strokeWidth="3" strokeLinecap="round"><path d="M20 6 9 17l-5-5"/></svg>
                            </span>
                            <span style={{fontSize:14,lineHeight:1.45,color:O.sub,fontWeight:500}}>{f}</span>
                          </div>
                        ))}
                      </div>

                      {current?(
                        <button
                          type="button"
                          disabled
                          style={{
                            width:"100%",padding:"14px 18px",borderRadius:14,border:`1px solid ${O.glassBorder}`,
                            background:O.glassStrong,color:O.brand,fontSize:15,fontWeight:800,
                            fontFamily:FONT_B,cursor:"default",
                            display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,
                          }}
                        >
                          <span style={{width:7,height:7,borderRadius:"50%",background:O.brand}}/>
                          Current plan
                        </button>
                      ):(
                        <button
                          type="button"
                          onClick={()=>goPlan(pl.id)}
                          disabled={!!planBusy}
                          style={{
                            width:"100%",padding:"14px 18px",borderRadius:14,
                            border:dark?"none":"1.5px solid rgba(232,236,241,.45)",
                            background:dark?"linear-gradient(135deg,#E8ECF1,#D5DBE3)":"rgba(232,236,241,.12)",
                            color:dark?"#171732":"#E8ECF1",
                            fontSize:15,fontWeight:800,fontFamily:FONT_B,
                            cursor:planBusy?"wait":"pointer",
                            opacity:planBusy&&planBusy!==pl.id?0.6:1,
                          }}
                        >
                          {planBusy===pl.id?"Redirecting…":`Choose ${pl.n}`}
                        </button>
                      )}
                    </div>
                  </ClipUp>
                );
              })}
            </div>
            <Reveal delay={280}>
              <div style={{textAlign:"center",marginTop:isMobile?22:28,fontSize:12.5,color:O.faint,fontWeight:600}}>
                All prices shown in USD. Cancel before renewal to avoid the next charge.
              </div>
            </Reveal>
          </>);
        })()}
      </div>
    </section>
  );
}
