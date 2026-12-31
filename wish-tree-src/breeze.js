// Spatial gusts run across the canopy. Each petiole stays fixed at its twig.
export function breeze(leafMat,moss,leaf){
 const time={value:0},power={value:0}
 function bend(material,coefficient){
  material.customProgramCacheKey=()=> 'spring-'+coefficient
  material.onBeforeCompile=s=>{
   if(material===leafMat){
    s.vertexShader='#define CANOPY_BLADE 1\n'+s.vertexShader
    // Transmitted sunlight stays tied to the local pigment and day/night lighting.
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eye=normalize(vViewPosition);
      float grazing=1.-abs(dot(normal,eye));
      vec3 pigment=diffuseColor.rgb;
      outgoingLight+=pigment*vec3(.86,1.,.74)*(.067+.14*grazing*grazing);
      #if NUM_DIR_LIGHTS > 0
       vec3 towardSun=directionalLights[0].direction;
       float through=max(0.,-dot(normal,towardSun));
       float wax=pow(max(0.,dot(normal,normalize(eye+towardSun))),13.);
       outgoingLight+=directionalLights[0].color*(pigment*vec3(.23,.18,.046)*through+.013*wax);
      #endif
      #include <opaque_fragment>
    `)
   }
   s.uniforms.gardenTime=time;s.uniforms.windPower=power
   s.vertexShader='uniform float gardenTime,windPower;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
     vec3 foot = instanceMatrix[3].xyz;
     float stem = clamp(position.z,0.,1.);
     float delay = dot(foot,vec3(1.63,-.72,.91));
     float air = gardenTime*1.62 - delay;
     float breeze = sin(air) + .39*sin(air*1.47+foot.z) + .22*sin(3.6*air+foot.x);
     float gust = .45+.55*smoothstep(-.65,.84,sin(air*.35+.31*foot.y));
     float phase = dot(instanceMatrix[2].xyz,vec3(8.9,6.2,-7.1));
     float flutter = sin(gardenTime*5.27+phase-delay);
     float lean = windPower*gust*stem*${coefficient};
     #ifdef CANOPY_BLADE
      // Each twig has its own sweep and every blade its own camber.
      float curl=sin(1.19*phase+delay);
      transformed.x+=.078*stem*stem*curl+.083*position.x*cos(phase+stem*5.);
      transformed.y+=.124*stem*stem*sin(phase+delay)+.39*position.x*curl*stem;
      transformed.z+=.018*stem*curl;
     #else
      transformed.x+=.036*stem*sin(phase)*stem;
     #endif
     transformed.y+=.096*stem*stem*cos(phase+1.3)+.23*position.x*sin(phase)*stem;
     transformed.y+=lean*(.082*breeze+.051*flutter*stem+.28*position.x*sin(phase+air));
     transformed.x+=lean*stem*(.047*breeze+.015*flutter);
     transformed.z-=lean*.018*breeze;
    #endif
   `)
  }
 }
 bend(leafMat,'1.0')
 const green=moss.clone()
 bend(green,'.73')
 return {green,update(ms,season,reduced){
  power.value=reduced?0:[1,.78,1.17,.51][season];time.value=ms*.001
 }}
}

