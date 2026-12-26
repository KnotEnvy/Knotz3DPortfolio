const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./SMAAPass--xe8LFS9.js","./three-renderer-CQil9ZuR.js","./three-core-CvuDGMhw.js","./preload-helper-B5U0W3t5.js","./signal-jE5C3YZy.js","./signal-C8mMrQhU.css"])))=>i.map(i=>d[i]);
import{_ as _e}from"./preload-helper-B5U0W3t5.js";import{W as Ae}from"./three-renderer-CQil9ZuR.js";import{an as m,bJ as Ce,al as vt,c6 as ee,ak as B,bx as It,g as G,b as zt,H as jt,ap as Pe,c7 as De,C as y,a as p,bs as I,bK as $,c8 as Ee,d as Le,aN as Fe,bY as ze,bX as je,bW as Be,bV as me,bU as Re,bT as Ie,bS as Oe,V as He,P as Ge,c9 as Ne,ca as E,cb as N,cc as tt,cd as Kt,bC as L,ce as pt,av as Yt,cf as ge,cg as U,ch as X,ci as ft,M as bt,cj as Q,ck as se,cl as ve,cm as Ue,cn as Ve,co as $e,S as We,L as qe,cp as Xe,cq as Ke,D as Ot,cr as wt,am as H,cs as be,ct as Ye,cu as Qe,bE as we,cv as St,B as Ze,cw as Je,cx as ye,cy as xe,cz as $t,cA as ie}from"./three-core-CvuDGMhw.js";import{s as At,t as oe,a as T,e as h,i as z,b as Qt,h as kt,r as ts,c as es}from"./signal-jE5C3YZy.js";const Bt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class yt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ss=new Ce(-1,1,1,-1,0,1);class is extends vt{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}}const os=new is;class Zt{constructor(t){this._mesh=new m(os,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ss)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Wt extends yt{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof B?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=It.clone(t.uniforms),this.material=new B({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Zt(this.material)}render(t,e,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ae extends yt{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,s){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,n;this.inverse?(a=0,n=1):(a=1,n=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),o.buffers.stencil.setClear(n),o.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class as extends yt{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ns{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const s=t.getSize(new G);this._width=s.width,this._height=s.height,e=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wt(Bt),this.copyPass.material.blending=Pe,this.clock=new De}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let s=!1;for(let i=0,o=this.passes.length;i<o;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),a.needsSwap){if(s){const n=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),r.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}ae!==void 0&&(a instanceof ae?s=!0:a instanceof as&&(s=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new G);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(s,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class rs extends yt{constructor(t,e,s=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new y}render(t,e,s){const i=t.autoClear;t.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const hs={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class mt extends yt{constructor(t,e=1,s,i){super(),this.strength=e,this.radius=s,this.threshold=i,this.resolution=t!==void 0?new G(t.x,t.y):new G(256,256),this.clearColor=new y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(o,a,{type:jt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const u=new zt(o,a,{type:jt});u.texture.name="UnrealBloomPass.h"+l,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const g=new zt(o,a,{type:jt});g.texture.name="UnrealBloomPass.v"+l,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),o=Math.round(o/2),a=Math.round(a/2)}const n=hs;this.highPassUniforms=It.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new B({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const r=[3,5,7,9,11];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(r[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new G(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new p(1,1,1),new p(1,1,1),new p(1,1,1),new p(1,1,1),new p(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=It.clone(Bt.uniforms),this.blendMaterial=new B({uniforms:this.copyUniforms,vertexShader:Bt.vertexShader,fragmentShader:Bt.fragmentShader,blending:I,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new y,this._oldClearAlpha=1,this._basic=new $,this._fsQuad=new Zt(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let s=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(s,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(s,i),this.renderTargetsVertical[o].setSize(s,i),this.separableBlurMaterials[o].uniforms.invSize.value=new G(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(t,e,s,i,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let n=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[r].uniforms.direction.value=mt.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[r]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=mt.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[r]),t.clear(),this._fsQuad.render(t),n=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(t*t))/t);return new B({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new G(.5,.5)},direction:{value:new G(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new B({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}mt.BlurDirectionX=new G(1,0);mt.BlurDirectionY=new G(0,1);const Ct={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ls extends yt{constructor(){super(),this.uniforms=It.clone(Ct.uniforms),this.material=new Ee({name:Ct.name,uniforms:this.uniforms,vertexShader:Ct.vertexShader,fragmentShader:Ct.fragmentShader}),this._fsQuad=new Zt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Le.getTransfer(this._outputColorSpace)===Fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ze?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===je?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Be?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===me?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Re?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ie?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Oe&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const cs={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new G(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},P=(c,t,e)=>c<t?t:c>e?e:c,ds=(c,t,e)=>c+(t-c)*e,A=(c,t,e,s)=>ds(c,t,1-Math.exp(-e*s)),Gt=(c,t,e)=>{const s=P((e-c)/(t-c),0,1);return s*s*(3-2*s)};function Jt(c){let t=c>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const us={uniforms:{tDiffuse:{value:null},time:{value:0},resolution:{value:new G(1,1)},amount:{value:.028},vignette:{value:.85},uBoost:{value:0},uDamage:{value:0},uFlash:{value:0},uAccent:{value:new y(5104065)},uShock:{value:new He(.5,.5,1,0)},uWarp:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;

    uniform sampler2D tDiffuse;
    uniform float time;
    uniform float amount;
    uniform float vignette;
    uniform float uBoost;
    uniform float uDamage;
    uniform float uFlash;
    uniform vec3 uAccent;
    uniform vec2 resolution;
    uniform vec4 uShock;
    uniform float uWarp;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(443.897, 441.423));
      p += dot(p, p + 19.19);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 uv = vUv;

      // Shockwave. A ring of refraction racing out from a detonation's screen
      // position: the frame itself bends where the blast front is. Aspect-
      // corrected so the ring is a circle, not an ellipse the shape of the
      // window, and faded as it grows so it never reaches the edges at strength.
      float ring = 0.0;
      if (uShock.w > 0.001 && uShock.z < 1.0) {
        float aspect = resolution.x / max(resolution.y, 1.0);
        vec2 d = (uv - uShock.xy) * vec2(aspect, 1.0);
        float dist = length(d);
        float radius = uShock.z * 0.95;
        float band = 1.0 - smoothstep(0.0, 0.07, abs(dist - radius));
        ring = band * (1.0 - uShock.z) * uShock.w;
        uv -= (d / max(dist, 1e-4)) * vec2(1.0 / aspect, 1.0) * ring * 0.035;
      }

      vec2 c = uv - 0.5;
      float r2 = dot(c, c);

      // Chromatic aberration, stronger toward the edges and under boost. Kept
      // subtle: the starfield is made of near-pixel-sized points, and splitting
      // a one-pixel feature by two pixels does not fringe it, it triples it into
      // three coloured dots and the whole sky turns to rainbow confetti.
      float ca = (r2 * 0.0014) * (1.0 + uBoost * 1.8 + uFlash * 1.6 + uWarp * 5.0) + ring * 0.006;

      // Radial streak. Taps are pulled toward the centre, weighted so the frame
      // edges smear hard under boost while the middle stays readable — the
      // cheapest convincing speed cue there is.
      //
      // The per-channel offsets are applied *inside* this loop on purpose. An
      // earlier version streaked into the colour and then re-sampled tDiffuse
      // for the red and blue channels afterwards, which threw the streak away on
      // two channels out of three and left boost looking green and noisy rather
      // than fast.
      // Boost has to read as direction, not as brightness. At 0.06 the radial
      // pull was subtle enough that the frame's speckle read as noise sitting on
      // a still image rather than as the frame moving — the streak has to be the
      // loudest thing about a boosted frame or the effect is doing nothing.
      float streak = uBoost * 0.105 + uFlash * 0.02 + uWarp * 0.16;
      vec3 col;
      if (streak > 0.0005) {
        vec3 accum = vec3(0.0);
        float total = 0.0;
        for (int i = 0; i < 5; i++) {
          float f = float(i) / 4.0;
          float w = 1.0 - f * 0.72;
          vec2 base = uv - c * f * streak * (0.35 + r2 * 2.2);
          accum.r += texture2D(tDiffuse, base + c * ca).r * w;
          accum.g += texture2D(tDiffuse, base).g * w;
          accum.b += texture2D(tDiffuse, base - c * ca).b * w;
          total += w;
        }
        col = accum / total;
      } else {
        col.r = texture2D(tDiffuse, uv + c * ca).r;
        col.g = texture2D(tDiffuse, uv).g;
        col.b = texture2D(tDiffuse, uv - c * ca).b;
      }

      // Grain.
      float n = hash(uv * resolution + fract(time) * 373.0);
      col += (n - 0.5) * amount;

      // Vignette.
      col *= mix(1.0, 1.0 - r2 * 1.2, vignette);

      // Damage: a red rim that breathes, so low hull is felt before it is read.
      //
      // The stops matter. r2 only reaches 0.5 in the corners, so an inner stop
      // of 0.06 saturated across most of the frame — during a boss fight, where
      // sentries fire continuously, the whole screen sat under a red wash and
      // the sector's own colour identity disappeared. Keep it on the edges.
      if (uDamage > 0.001) {
        float edge = smoothstep(0.26, 0.5, r2);
        float beat = 0.7 + 0.3 * sin(time * 7.0);
        col = mix(col, vec3(0.85, 0.06, 0.16), edge * uDamage * 0.4 * beat);
      }

      // Explosion flash, tinted with the sector accent so it never reads grey.
      // Deliberately modest: a flash should be a punch you feel over a few
      // frames, not a white-out you have to sit through.
      col += mix(vec3(1.0), uAccent, 0.28) * uFlash * 0.34;

      // The blast front carries a little light of its own, so the ring reads as
      // energy rather than as a lens defect.
      col += uAccent * ring * 0.16;

      // Arrival: the edges glow in the new sector's colour as the frame
      // un-stretches, which is what sells "we just dropped out of warp".
      col += uAccent * smoothstep(0.08, 0.5, r2) * uWarp * 0.45;

      // Scanline. Subtle enough to survive on a phone, present enough to sell
      // the terminal fiction on a desktop.
      col *= 1.0 - 0.012 * step(0.5, fract(uv.y * resolution.y * 0.5));

      gl_FragColor = vec4(col, 1.0);
    }
  `},Y=[{id:0,name:"Low",pixelRatio:1,bloomStrength:.5,starCount:1800,detail:.5,particles:1500,grain:!1,aa:"fxaa"},{id:1,name:"Medium",pixelRatio:1.3,bloomStrength:.66,starCount:2800,detail:.8,particles:3e3,grain:!0,aa:"fxaa"},{id:2,name:"High",pixelRatio:1.85,bloomStrength:.8,starCount:4200,detail:1,particles:5e3,grain:!0,aa:"smaa"}];class ps{constructor(t){this.canvas=t,this.tier=fs();const e=new URLSearchParams(location.search).get("tier");if(e!==null){const s=Number(e);Number.isFinite(s)&&Y[P(s,0,Y.length-1)]&&(this.tier=Y[P(s,0,Y.length-1)])}this.renderer=new Ae({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1}),this.renderer.setClearColor(197642,1),this.renderer.toneMapping=me,this.renderer.toneMappingExposure=.95,this.camera=new Ge(66,1,.6,6e3),this.camera.position.set(0,6,40),this.composer=new ns(this.renderer),this.renderPass=new rs(this.scene,this.camera),this.composer.addPass(this.renderPass),this.bloomPass=new mt(new G(1,1),this.tier.bloomStrength,.45,.62),this.composer.addPass(this.bloomPass),this.compositePass=new Wt(us),this.composer.addPass(this.compositePass),this.fxaaPass=new Wt(cs),this.composer.addPass(this.fxaaPass),this.outputPass=new ls,this.composer.addPass(this.outputPass),this.applyTier(this.tier),this.resize(),window.addEventListener("resize",this.resize,{passive:!0}),window.addEventListener("orientationchange",this.resize,{passive:!0})}renderer;scene=new Ne;camera;composer;bloomPass;compositePass;renderPass;outputPass;smaaPass=null;fxaaPass;boost=0;damage=0;flash=0;warpAmt=0;shockAge=1;shockTtl=1;shockProj=new p;tier;frameSamples=[];lastDowngrade=0;smaaLoading=!1;applyTier(t){this.tier=t,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.pixelRatio)),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.bloomPass.strength=t.bloomStrength,this.compositePass.uniforms.amount.value=t.grain?.028:0,t.aa==="smaa"&&this.loadSmaa(),this.applyAa(),this.resize()}async loadSmaa(){if(!(this.smaaPass||this.smaaLoading)){this.smaaLoading=!0;try{const t=await _e(()=>import("./SMAAPass--xe8LFS9.js"),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url),e=new t.SMAAPass,s=this.composer.passes.indexOf(this.outputPass);this.composer.insertPass(e,s<0?this.composer.passes.length:s),this.smaaPass=e;const i=this.renderer.getPixelRatio();e.setSize(window.innerWidth*i,window.innerHeight*i),this.applyAa()}catch{}finally{this.smaaLoading=!1}}}applyAa(){const t=this.tier.aa==="smaa"&&!!this.smaaPass;this.smaaPass&&(this.smaaPass.enabled=t),this.fxaaPass.enabled=!t}setTier(t){const e=Y[P(t,0,Y.length-1)];e.id!==this.tier.id&&this.applyTier(e)}resize=()=>{const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.composer.setSize(t,e);const s=this.renderer.getPixelRatio();this.compositePass.uniforms.resolution.value.set(t*s,e*s),this.fxaaPass.material.uniforms.resolution.value.set(1/(t*s),1/(e*s)),this.smaaPass?.setSize(t*s,e*s)};setPost(t,e,s){this.boost=t,this.damage=e,this.compositePass.uniforms.uAccent.value.lerp(s,.08)}punch(t){this.flash=Math.min(.7,this.flash+t)}shockwave(t,e=1,s=.9){const i=this.shockProj.copy(t).project(this.camera);if(i.z>1||i.z<-1)return;this.compositePass.uniforms.uShock.value.set(i.x*.5+.5,i.y*.5+.5,0,P(e,0,1.5)),this.shockAge=0,this.shockTtl=s}get warpLevel(){return this.warpAmt}warp(t=1){this.warpAmt=Math.max(this.warpAmt,t)}governQuality(t,e){if(this.frameSamples.push(t),this.frameSamples.length<90)return;const s=this.frameSamples.reduce((i,o)=>i+o,0)/this.frameSamples.length;this.frameSamples.length=0,s>1/38&&this.tier.id>0&&e-this.lastDowngrade>6e3&&(this.lastDowngrade=e,this.applyTier(Y[this.tier.id-1]))}render(t,e){const s=this.compositePass.uniforms;if(s.time.value=e,s.uBoost.value=A(s.uBoost.value,this.boost,3,t),s.uDamage.value=A(s.uDamage.value,this.damage,4,t),this.flash=Math.max(0,this.flash-t*8),s.uFlash.value=this.flash,this.warpAmt=Math.max(0,this.warpAmt-t*1.4),s.uWarp.value=this.warpAmt*this.warpAmt,this.shockAge<this.shockTtl){this.shockAge+=t;const i=Math.min(1,this.shockAge/this.shockTtl);s.uShock.value.z=1-Math.pow(1-i,2.2)}else s.uShock.value.w=0;this.composer.render(),this.governQuality(t,performance.now())}dispose(){window.removeEventListener("resize",this.resize),window.removeEventListener("orientationchange",this.resize),this.composer.dispose(),this.renderer.dispose()}}function fs(){const c=navigator,t=c.hardwareConcurrency??4,e=c.deviceMemory??4,s=window.matchMedia("(pointer: coarse)").matches,i=Math.min(window.innerWidth,window.innerHeight)<700;return s&&(t<=4||e<=3)?Y[0]:s||i||t<=4||e<=4?Y[1]:Y[2]}const ne={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"boost",ShiftRight:"boost",Space:"fire",KeyJ:"fire",KeyC:"brake",ControlLeft:"brake"},re=88;class ms{constructor(t){this.target=t,this.coarse=window.matchMedia("(pointer: coarse)").matches,this.bind()}state={steer:0,pitch:0,boost:0,fire:!1,brake:!1};pressed={up:!1,down:!1,left:!1,right:!1,boost:!1,fire:!1,brake:!1};aimX=0;aimY=0;usingPointer=!1;mouseFire=!1;touchId=null;touchOx=0;touchOy=0;stickX=0;stickY=0;touchBoost=!1;touchFire=!1;moved=!1;coarse;disposers=[];bind(){const t=l=>{const u=ne[l.code];u&&(l.target instanceof HTMLInputElement||l.target instanceof HTMLTextAreaElement||document.documentElement.classList.contains("brief-mode")||l.defaultPrevented||l.code==="Space"&&l.target instanceof HTMLElement&&l.target.closest("a, button")||(l.code==="Space"&&l.preventDefault(),this.pressed[u]=!0,(u==="left"||u==="right"||u==="up"||u==="down")&&(this.usingPointer=!1),this.moved=!0))},e=l=>{const u=ne[l.code];u&&(this.pressed[u]=!1)},s=()=>{for(const l of Object.keys(this.pressed))this.pressed[l]=!1;this.mouseFire=!1,this.touchId=null,this.stickX=0,this.stickY=0},i=l=>{const u=this.target.getBoundingClientRect();this.aimX=P((l.clientX-u.left)/u.width*2-1,-1,1),this.aimY=P((l.clientY-u.top)/u.height*2-1,-1,1),this.usingPointer=!0,this.moved=!0},o=l=>{if(l.pointerType==="touch"){if(l.pointerId!==this.touchId)return;this.stickX=P((l.clientX-this.touchOx)/re,-1,1),this.stickY=P((l.clientY-this.touchOy)/re,-1,1),this.moved=!0;return}i(l)},a=l=>{if(l.pointerType==="touch"){if(this.touchId!==null)return;this.touchId=l.pointerId,this.touchOx=l.clientX,this.touchOy=l.clientY,this.stickX=0,this.stickY=0,this.moved=!0;return}i(l),this.mouseFire=!0},n=l=>{l.pointerId===this.touchId&&(this.touchId=null,this.stickX=0,this.stickY=0),l.pointerType!=="touch"&&(this.mouseFire=!1)},r=()=>{this.usingPointer=!1,this.aimX=0,this.aimY=0,this.mouseFire=!1},d=l=>l.preventDefault();this.target.addEventListener("pointermove",o,{passive:!0}),this.target.addEventListener("pointerdown",a,{passive:!0}),this.target.addEventListener("pointerleave",r,{passive:!0}),this.target.addEventListener("contextmenu",d),window.addEventListener("pointerup",n,{passive:!0}),window.addEventListener("pointercancel",n,{passive:!0}),window.addEventListener("keydown",t),window.addEventListener("keyup",e),window.addEventListener("blur",s),this.disposers.push(()=>this.target.removeEventListener("pointermove",o),()=>this.target.removeEventListener("pointerdown",a),()=>this.target.removeEventListener("pointerleave",r),()=>this.target.removeEventListener("contextmenu",d),()=>window.removeEventListener("pointerup",n),()=>window.removeEventListener("pointercancel",n),()=>window.removeEventListener("keydown",t),()=>window.removeEventListener("keyup",e),()=>window.removeEventListener("blur",s))}get reticle(){return this.touchId!==null?{x:this.stickX,y:this.stickY,active:!0}:{x:this.aimX,y:this.aimY,active:this.usingPointer}}sample(t){const e=this.state;if(!t)return e.steer=0,e.pitch=0,e.boost=0,e.fire=!1,e.brake=!1,e;const s=(this.pressed.right?1:0)-(this.pressed.left?1:0),i=(this.pressed.up?1:0)-(this.pressed.down?1:0);return this.touchId!==null?(e.steer=this.stickX,e.pitch=-this.stickY):s!==0||i!==0?(e.steer=s,e.pitch=i):this.usingPointer?(e.steer=Math.abs(this.aimX)<.06?0:this.aimX,e.pitch=Math.abs(this.aimY)<.06?0:-this.aimY):(e.steer=0,e.pitch=0),e.boost=this.pressed.boost||this.touchBoost?1:0,e.fire=this.pressed.fire||this.mouseFire||this.touchFire||this.coarse&&this.touchId!==null,e.brake=this.pressed.brake,e}dispose(){for(const t of this.disposers)t();this.disposers=[]}}class gs{map=new Map;on(t,e){let s=this.map.get(t);return s||(s=new Set,this.map.set(t,s)),s.add(e),()=>s.delete(e)}emit(t,e){const s=this.map.get(t);if(s)for(const i of s)i(e)}}const M=new gs,lt=[{at:0,name:"CADET"},{at:120,name:"OPERATOR"},{at:320,name:"ANALYST"},{at:600,name:"ARCHITECT"},{at:940,name:"ACE"}],he=25,vs=40,bs=60,ws=90,te=[{id:"first-contact",name:"First Contact",note:"Reached your first sector"},{id:"first-shard",name:"Data Miner",note:"Collected a data shard"},{id:"streak-5",name:"On A Roll",note:"Five shards without stopping"},{id:"decrypt-1",name:"Decrypted",note:"Cleared every shard in a sector"},{id:"ventures",name:"Camera Crew",note:"Opened the chase camera note"},{id:"terminal",name:"Console Cowboy",note:"Opened the terminal"},{id:"warp",name:"Shortcut",note:"Warped with a terminal command"},{id:"all-sectors",name:"Full Sweep",note:"Visited all six sectors"},{id:"completionist",name:"Completionist",note:"Collected every shard on the map"},{id:"brief",name:"Field Guide",note:"Opened the field notes in flight"},{id:"first-blood",name:"First Blood",note:"Destroyed your first hostile"},{id:"node-1",name:"Codebreaker",note:"Broke an encryption node"},{id:"sharpshooter",name:"Sharpshooter",note:"Twenty-five hostiles destroyed"},{id:"gunner",name:"Gunnery Certified",note:"One hundred hostiles destroyed"},{id:"unshaken",name:"Unshaken",note:"Broke a node at full hull integrity"},{id:"chain-5",name:"Chain Reaction",note:"Five kills in one unbroken chain"}],ys=new Map(te.map(c=>[c.id,c]));class xs{data;streak=0;streakTimer=0;startedAt=performance.now();constructor(){this.data=At.load(),M.on("codex:open",({id:t})=>{t==="ventures"&&this.unlock("ventures")})}get xp(){return this.data.xp}get level(){return lt.filter(t=>this.xp>=t.at).length}get rank(){let t=lt[0].name;for(const e of lt)this.xp>=e.at&&(t=e.name);return t}get rankPct(){const t=this.level-1,e=lt[t],s=lt[t+1];return s?(this.xp-e.at)/(s.at-e.at):1}get collected(){return Object.values(this.data.shards).reduce((t,e)=>t+e.length,0)}get totalShards(){return oe}shardsIn(t){return this.data.shards[t]??[]}isDecrypted(t){const e=T.find(s=>s.id===t);return!!e&&this.shardsIn(t).length>=e.shards}hasVisited(t){return this.data.visited.includes(t)}addXp(t){const e=this.level;this.data.xp+=t,M.emit("xp:change",{xp:this.xp,level:this.level,rank:this.rank,pct:this.rankPct}),this.level>e&&M.emit("achievement",{id:"rank",name:`Rank up — ${this.rank}`,note:`${this.xp} XP`}),this.persist()}collectShard(t,e){const s=this.data.shards[t]??(this.data.shards[t]=[]);if(s.includes(e))return!1;s.push(e);const i=performance.now();return this.streak=i-this.streakTimer<2600?this.streak+1:0,this.streakTimer=i,this.addXp(he),M.emit("shard:collect",{sector:t,total:this.collected,xp:he}),this.unlock("first-shard"),this.streak>=4&&this.unlock("streak-5"),this.isDecrypted(t)&&(this.addXp(bs),this.unlock("decrypt-1")),this.collected>=oe&&this.unlock("completionist"),!0}recordKill(t){this.data.kills+=1,this.addXp(t),this.unlock("first-blood"),this.data.kills>=25&&this.unlock("sharpshooter"),this.data.kills>=100&&this.unlock("gunner")}recordNode(t){this.data.nodes+=1,this.addXp(ws),this.unlock("node-1"),t&&this.unlock("unshaken")}get kills(){return this.data.kills}get nodesBroken(){return this.data.nodes}get achievements(){return this.data.achievements}visit(t){this.hasVisited(t)||(this.data.visited.push(t),this.addXp(vs),this.unlock("first-contact"),this.data.visited.length>=T.length&&this.unlock("all-sectors"),this.persist())}unlock(t){if(this.data.achievements.includes(t))return;const e=ys.get(t);e&&(this.data.achievements.push(t),M.emit("achievement",{id:e.id,name:e.name,note:e.note}),this.persist())}markIntroSeen(){this.data.seenIntro=!0,this.persist()}setMuted(t){this.data.muted=t,this.persist()}setMusic(t){this.data.music=t,this.persist()}setBrief(t){this.data.brief=t,t&&this.unlock("brief"),this.persist()}reset(){const{muted:t,music:e}=this.data;At.clear(),this.data={...At.load(),muted:t,music:e},this.persist(),M.emit("xp:change",{xp:0,level:1,rank:lt[0].name,pct:0})}persist(){At.write(this.data)}}const Ms=`
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vLocal;
  varying float vDepth;

  void main() {
    vLocal = position;
    #ifdef USE_INSTANCING
      vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
      vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
    #else
      vec4 world = modelMatrix * vec4(position, 1.0);
      vNormalW = normalize(mat3(modelMatrix) * normal);
    #endif
    vViewDir = normalize(cameraPosition - world.xyz);
    vec4 mv = viewMatrix * world;
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,Ss=`
  precision highp float;

  uniform vec3 uColor;
  uniform vec3 uBase;
  uniform float uRim;
  uniform float uPower;
  uniform float uGlow;
  uniform float uTime;
  uniform float uHit;
  uniform float uScan;
  uniform float uOpacity;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uPanel;

  varying vec3 vNormalW;
  varying vec3 vViewDir;
  varying vec3 vLocal;
  varying float vDepth;

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);

    // Two fixed lights: a cool key from high right, a warm fill from low left.
    // Hard-coded because the whole scene shares one lighting story and a real
    // light rig would only ever be told to reproduce this.
    float key = max(dot(N, normalize(vec3(0.45, 0.8, 0.35))), 0.0);
    float fill = max(dot(N, normalize(vec3(-0.6, -0.25, -0.7))), 0.0);

    float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), uPower);

    vec3 col = uBase * (0.22 + key * 0.75 + fill * 0.3);

    /*
     * Procedural panelling.
     *
     * Triplanar so it works on any shape without UVs, and weighted by the
     * surface normal so the lines run across faces rather than smearing down
     * them. Two frequencies: wide plates, and a finer seam every fourth plate.
     *
     * This is the cheapest available answer to "everything is flat emissive
     * with no material variation" — it gives every hull, prop, enemy and
     * landmark a sense of being fabricated out of parts, from one extra dozen
     * instructions, with no texture fetch and no extra draw.
     */
    if (uPanel > 0.0) {
      vec3 p = vLocal / uPanel;
      vec3 seam = abs(fract(p) - 0.5);
      vec3 fw = fwidth(p) * 1.5;
      vec3 lines = 1.0 - smoothstep(vec3(0.0), max(fw, vec3(0.015)), seam);
      vec3 an = abs(N);
      // Triplanar weights: a line only counts on the two axes across the face.
      float plate = clamp(lines.x * (1.0 - an.x) + lines.y * (1.0 - an.y) + lines.z * (1.0 - an.z), 0.0, 1.0);

      vec3 q = p * 0.25;
      vec3 seam2 = abs(fract(q) - 0.5);
      vec3 fw2 = fwidth(q) * 1.5;
      vec3 lines2 = 1.0 - smoothstep(vec3(0.0), max(fw2, vec3(0.01)), seam2);
      float major = clamp(lines2.x * (1.0 - an.x) + lines2.y * (1.0 - an.y) + lines2.z * (1.0 - an.z), 0.0, 1.0);

      /*
       * Seam lines are high frequency, and high frequency is exactly what
       * distance destroys. Worse than destroys: once a plate is about a pixel
       * across, every fragment is "on a line", plate saturates to 1, and the
       * whole surface goes uniformly dark — panelling that actively makes
       * things look worse the further away they are. Fade the line terms out
       * before they reach that point.
       */
      float cellPx = max(max(fw.x, fw.y), fw.z);
      float lineFade = 1.0 - smoothstep(0.22, 0.5, cellPx);

      // Recessed seams read as shadow; the wider joins pick up a little of the
      // accent, as though light is leaking out of the structure.
      col *= 1.0 - plate * 0.62 * lineFade;
      col += uColor * major * 0.28 * lineFade;

      /*
       * Per-plate tone, which is what actually carries the material story at
       * gameplay range. Reviewers kept saying the panelling "all but disappears
       * under fog and bloom" at combat distance, and they were right: lines
       * alone cannot survive it. Plate *values* are low frequency, so they
       * survive any distance the geometry itself does — a distant hull reads as
       * assembled out of slightly mismatched panels rather than as one flat
       * shape, which is the whole point.
       */
      vec3 cell = floor(p);
      float tone = fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
      col *= 0.90 + tone * 0.20;
    }

    col += uColor * fres * uRim * 1.9;
    col += uColor * uGlow;

    // Travelling band: reads as data moving through the structure.
    if (uScan > 0.5) {
      float band = smoothstep(0.9, 1.0, sin(vLocal.y * 0.22 - uTime * 1.7) * 0.5 + 0.5);
      col += uColor * band * 0.28;
    }

    // Damage flash: blow the whole surface toward white on a hit so the player
    // gets unambiguous feedback even when the impact particles are off-screen.
    col = mix(col, vec3(2.4), uHit * 0.8);

    // Exponential-squared fog, matching three's own FogExp2 so custom-shaded
    // objects sit in the same atmosphere as everything else.
    //
    // This is doing far more work than "a bit of haze". Without it nothing in
    // the scene recedes: a structure six hundred metres down a curving corridor
    // renders exactly as crisp as the ship, so it reads as an object directly in
    // front of the player rather than as distant scenery, and the corridor loses
    // all sense of depth.
    float fogFactor = 1.0 - exp(-pow(uFogDensity * vDepth, 2.0));
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, uOpacity);
  }
`;function ut(c){const t=new B({uniforms:{uColor:{value:new y(c.color)},uBase:{value:new y(c.base??527640)},uRim:{value:c.rim??1},uPower:{value:c.power??2.6},uGlow:{value:c.glow??.05},uTime:{value:0},uHit:{value:0},uScan:{value:c.scan?1:0},uOpacity:{value:c.opacity??1},uFogColor:{value:new y(329487)},uFogDensity:{value:0},uPanel:{value:c.panel??0}},vertexShader:Ms,fragmentShader:Ss,transparent:c.transparent??!1});return Me.add(t),t}const Me=new Set;function ks(c,t){for(const e of Me)e.uniforms.uFogColor.value.copy(c),e.uniforms.uFogDensity.value=t}function j(c,t=1){return new $({color:c,transparent:!0,opacity:t,blending:I,depthWrite:!1,toneMapped:!1})}const qt=[],_=c=>(qt.push(c),c),R=(c,t=1)=>_(new $({color:c,transparent:t<1,opacity:t,toneMapped:!1})),it=c=>_(ut({color:c,base:66e4,rim:1.5,power:2.1,glow:.08,panel:3.5})),Ts=(c,t)=>_(new Ve({color:c,transparent:!0,opacity:t,toneMapped:!1}));function gt(c,t,e=.55,s=18){return new ve(_(new Ue(c,s)),Ts(t,e))}function _s(c){switch(c.form){case"knot":return As(c.color);case"twin":return Cs(c.color);case"reactor":return Ps(c.color);case"cabinet":return Ds(c.color);case"spine":return Es(c.color);case"beacon":return Ls(c.color)}}function As(c){const t=new E,e=new m(_(new se(13,3.1,180,20,2,3)),it(c)),s=new m(_(new se(13.4,3.35,72,8,2,3)),_(new $({color:c,wireframe:!0,transparent:!0,opacity:.26,toneMapped:!1}))),i=new m(_(new tt(5.2,1)),R(c)),o=new m(_(new U(23,.3,6,110)),R(c,.55)),a=new m(_(new U(28,.22,6,110)),R(c,.3));return a.rotation.y=Math.PI/2,t.add(e,s,i,o,a),{object:t,update(n,r,d){t.rotation.y=n*.16,e.rotation.x=Math.sin(n*.11)*.22,s.rotation.x=e.rotation.x,i.scale.setScalar((1+Math.sin(n*1.6)*.05)*(.9+d*.35)),o.rotation.z=n*.35,o.rotation.x=Math.PI/2+Math.sin(n*.4)*.35,a.rotation.z=-n*.25},dispose(){}}}function Cs(c){const t=new E,e=[];for(const[n,r]of[-13,13].entries()){const d=n===0?34:26,l=_(new L(9,d,9,1,4,1)),u=new E,g=new m(l,it(c)),f=gt(l,c,.55),w=new m(_(new L(11,.9,11)),R(c,.85));w.position.y=d/2+1.2,u.add(g,f,w),u.position.set(r,d/2-10,n===0?-3:4),e.push(u),t.add(u)}const s=_(new L(28,.6,2.4)),i=new m(s,R(c,.6));i.position.y=4,i.rotation.y=-.2,t.add(i);const o=_(new U(24,.35,8,120)),a=new m(o,R(c,.5));return a.rotation.x=Math.PI/2,a.position.y=-12,t.add(a),{object:t,update(n,r,d){t.rotation.y=Math.sin(n*.14)*.3,a.rotation.z=n*.32,a.position.y=-12+Math.sin(n*.7)*1.6,e.forEach((l,u)=>{l.position.y+=Math.sin(n*.9+u*1.7)*.012}),i.scale.x=1+d*.04},dispose(){}}}function Ps(c){const t=new E,e=_(new tt(9,2)),s=new m(e,it(c)),i=gt(e,c,.5,12),o=new m(_(new tt(5.4,1)),R(c));t.add(s,i,o);const a=[],n=[17,21.5,26];for(let v=0;v<3;v++){const x=new m(_(new U(n[v],.34,8,140)),R(c,.62-v*.12));x.rotation.set(Math.PI/2+v*.5,v*.9,v*.3),a.push(x),t.add(x)}const r=_(new pt(1.1,0)),d=R(c,.9),l=new X(r,d,14);l.instanceMatrix.setUsage(ft),t.add(l);const u=new bt,g=new Q,f=new p,w=new p(1,1,1);return{object:t,update(v,x,S){t.rotation.y=v*.1,a.forEach((b,k)=>{b.rotation.z=v*(.35+k*.18)*(k%2?-1:1),b.rotation.x=Math.PI/2+k*.5+Math.sin(v*.3+k)*.2}),o.scale.setScalar(1+Math.sin(v*2.4)*.08+S*.2),s.rotation.y=-v*.2;for(let b=0;b<14;b++){const k=b/14*Math.PI*2+v*(.5+b%3*.2),D=14+b%4*4;f.set(Math.cos(k)*D,Math.sin(k*1.7+b)*6,Math.sin(k)*D),g.setFromAxisAngle(new p(0,1,0),k),u.compose(f,g,w),l.setMatrixAt(b,u)}l.instanceMatrix.needsUpdate=!0},dispose(){}}}function Ds(c){const t=new E,e=_(new L(18,30,12)),s=new m(e,it(c));t.add(s,gt(e,c,.6));const i=_(new B({uniforms:{uTime:{value:0},uColor:{value:new y(c)},uAct:{value:0}},transparent:!0,toneMapped:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        uniform float uTime; uniform vec3 uColor; uniform float uAct; varying vec2 vUv;
        float box(vec2 p, vec2 b){ vec2 d = abs(p) - b; return length(max(d,0.0)) + min(max(d.x,d.y),0.0); }
        void main(){
          vec2 uv = vUv;
          // Marching invader-ish blocks.
          vec2 g = fract(uv * vec2(9.0, 7.0) + vec2(floor(uTime*2.0)*0.11, uTime * 0.18));
          float cell = step(0.62, g.x) * step(0.62, g.y);
          float scan = 0.5 + 0.5 * sin(uv.y * 90.0 - uTime * 6.0);
          float glow = 0.22 + cell * 0.9;
          vec3 c = uColor * (glow + scan * 0.12) * (0.7 + uAct * 0.8);
          gl_FragColor = vec4(c, 0.95);
        }`})),o=new m(_(new Yt(13,10)),i);o.position.set(0,6,6.1),o.rotation.x=-.14,t.add(o);const a=_(new L(19,3.2,1)),n=new m(a,R(c,.9));n.position.set(0,16,5.6),t.add(n);const r=new m(_(new L(17,1.2,7)),it(c));r.position.set(0,-2.6,8),r.rotation.x=-.25,t.add(r);const d=new m(_(new ge(.5,2.6,4,8)),R(16777215,.9));d.position.set(-4,-.6,8),t.add(d);for(let u=0;u<3;u++){const g=new m(_(new N(.8,.8,.5,16)),R(c,.95));g.position.set(1+u*2.6,-1.4,8),g.rotation.x=-.25,t.add(g)}const l=new m(_(new N(16,18,1.4,48,1,!0)),R(c,.28));return l.position.y=-16,t.add(l),t.scale.setScalar(.85),{object:t,update(u,g,f){t.rotation.y=Math.sin(u*.2)*.35+.15,t.position.y=Math.sin(u*.6)*.9,i.uniforms.uTime.value=u,i.uniforms.uAct.value=f,d.rotation.z=Math.sin(u*3.1)*.35,l.rotation.y=-u*.3},dispose(){}}}function Es(c){const t=new E,e=[],s=6;for(let a=0;a<s;a++){const n=22-a*1.9,r=_(new L(n,.9,11)),d=new E;d.add(new m(r,it(c)),gt(r,c,.7)),d.position.y=-14+a*6.2,d.rotation.y=a*.42,e.push(d),t.add(d)}const i=new m(_(new N(.5,.5,42,12)),R(c,.55));i.position.y=2,t.add(i);const o=new m(_(new pt(3.4,0)),R(c));return o.position.y=25,t.add(o),{object:t,update(a,n,r){e.forEach((d,l)=>{d.rotation.y=l*.42+a*(.12+l*.02),d.position.y=-14+l*6.2+Math.sin(a*.8+l*.6)*.5}),o.rotation.y=a*.9,o.rotation.x=a*.5,o.scale.setScalar(1+r*.35+Math.sin(a*2)*.06)},dispose(){}}}function Ls(c){const t=new E,e=_(new N(.9,2.6,42,10)),s=new m(e,it(c));t.add(s,gt(e,c,.45));const i=new m(_(new tt(5,2)),R(c));i.position.y=24,t.add(i);const o=new m(_(new tt(8.2,1)),_(new $({color:c,wireframe:!0,transparent:!0,opacity:.35,toneMapped:!1})));o.position.y=24,t.add(o);const a=[];for(let r=0;r<4;r++){const d=new m(_(new Kt(1,1.35,80)),R(c,.5));d.rotation.x=Math.PI/2,d.position.y=24,a.push(d),t.add(d)}const n=new m(_(new N(14,17,2,6)),it(c));return n.position.y=-22,t.add(n,(()=>{const r=gt(_(new N(14,17,2,6)),c,.7);return r.position.y=-22,r})()),{object:t,update(r,d,l){t.rotation.y=r*.14,i.rotation.y=-r*.6,i.scale.setScalar(1+Math.sin(r*2.2)*.07+l*.25),o.rotation.y=r*.35,o.rotation.z=r*.2,a.forEach((u,g)=>{const f=(r*.35+g/a.length)%1,w=1+f*34;u.scale.setScalar(w),u.material.opacity=(1-f)*.55*(.5+l*.5)})},dispose(){}}}function Fs(){for(const c of qt)c.dispose();qt.length=0}function zs(c,t,e,s){const i=Math.min(window.devicePixelRatio||1,2),o=1024,a=420,n=document.createElement("canvas");n.width=o*i,n.height=a*i;const r=n.getContext("2d");r.scale(i,i);const d=`#${s.toString(16).padStart(6,"0")}`,l=o/2;r.textAlign="center",r.textBaseline="middle";const u=r.createLinearGradient(0,250,0,a);u.addColorStop(0,d),u.addColorStop(1,"rgba(0,0,0,0)"),r.strokeStyle=u,r.lineWidth=2,r.beginPath(),r.moveTo(l,250),r.lineTo(l,a-10),r.stroke();const g=250,f=44,w=524,v=190,x=34;r.strokeStyle=d,r.globalAlpha=.85,r.lineWidth=3;for(const[D,q,ht,et]of[[g,f,1,1],[g+w,f,-1,1],[g,f+v,1,-1],[g+w,f+v,-1,-1]])r.beginPath(),r.moveTo(D+ht*x,q),r.lineTo(D,q),r.lineTo(D,q+et*x),r.stroke();r.globalAlpha=1,r.font='600 26px "JetBrains Mono", ui-monospace, monospace',r.fillStyle=d,r.globalAlpha=.9,r.fillText(c.toUpperCase(),l,78),r.globalAlpha=1,r.font='700 84px "Space Grotesk", system-ui, sans-serif',r.shadowColor=d,r.shadowBlur=34,r.fillStyle="#eafcff",r.fillText(t,l,140),r.shadowBlur=0,r.font='400 27px "Inter", system-ui, sans-serif',r.fillStyle=d,r.globalAlpha=.8,r.fillText(e,l,200),r.globalAlpha=1,r.globalCompositeOperation="destination-out",r.fillStyle="rgba(0,0,0,0.35)";for(let D=f;D<f+v;D+=4)r.fillRect(g,D,w,1.6);r.globalCompositeOperation="source-over";const S=new $e(n);S.colorSpace=We,S.anisotropy=4,S.generateMipmaps=!0,S.minFilter=qe,S.needsUpdate=!0;const b=new Xe({map:S,transparent:!0,depthWrite:!1,blending:I,toneMapped:!1}),k=new Ke(b);return k.scale.set(58,24,1),{sprite:k,dispose:()=>{S.dispose(),b.dispose()}}}const js=`
  varying vec3 vLocal;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  void main() {
    vLocal = position;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Bs=`
  precision highp float;
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uHealth;
  uniform float uFlash;
  uniform vec3 uHitPoint;
  uniform float uHitAge;
  varying vec3 vLocal;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  // Hex distance field on a spherical shell, derived from the two dominant
  // axes of the local position. Cheap, and the seams read as panel joins.
  float hexGrid(vec2 p) {
    p *= 5.5;
    vec2 q = vec2(p.x * 1.1547, p.y + p.x * 0.5774);
    vec2 f = fract(q);
    vec2 i = floor(q);
    float d = min(min(f.x, f.y), 1.0 - max(f.x, f.y));
    // Silence the unused-warning-free path: i participates via jitter.
    d += 0.02 * fract(sin(dot(i, vec2(12.9898, 78.233))) * 43758.5453);
    return smoothstep(0.0, 0.09, d);
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(vViewDir);
    float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.2);

    vec3 d = normalize(vLocal);
    float cells = 1.0 - hexGrid(vec2(atan(d.z, d.x) * 0.7, d.y * 1.6));

    // Impact ripple: a ring expanding from the last hit point.
    float ring = 0.0;
    if (uHitAge < 1.0) {
      float dist = distance(normalize(uHitPoint), d);
      float r = uHitAge * 1.7;
      ring = smoothstep(0.22, 0.0, abs(dist - r)) * (1.0 - uHitAge);
    }

    float breathe = 0.5 + 0.5 * sin(uTime * 1.4 + d.y * 3.0);

    // Restrained on purpose. This is a 26-metre additive sphere with the
    // sector's landmark inside it — push the brightness and the shield stops
    // reading as a shield and becomes an opaque glowing ball that hides the
    // thing the visitor came to look at. Impact ripples and the hit flash are
    // the only parts allowed to go genuinely bright.
    float a = (0.02 + cells * 0.06 + fres * 0.2) * uHealth;
    a += ring * 0.6 + uFlash * 0.26;

    // Held well down. The Fresnel term peaks at the silhouette, which is
    // exactly where an additive sphere overlaps the core behind it — pushed
    // any harder the shield stops reading as a shell and becomes a white smear
    // with no geometry left in it, taking the boss with it.
    vec3 col = uColor * (0.2 + cells * 0.2 + fres * 0.45 + ring * 2.2 + uFlash * 1.3);
    col += vec3(1.0) * ring * 0.9;
    col *= 0.7 + breathe * 0.3;

    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
  }
`;class Rs{constructor(t,e,s){this.def=t,this.particles=e,this.impacts=s,this.object.position.set(...t.position),this.object.name=`sector:${t.id}`,this.radius=26;const i=o=>(this.bin.push(o),o);this.landmark=_s(t),this.object.add(this.landmark.object),this.label=zs(t.code,t.name,t.subtitle,t.color),this.label.sprite.position.set(0,56,0),this.object.add(this.label.sprite),this.shieldMat=i(new B({uniforms:{uColor:{value:new y(t.color)},uTime:{value:0},uHealth:{value:1},uFlash:{value:0},uHitPoint:{value:new p(0,1,0)},uHitAge:{value:2}},vertexShader:js,fragmentShader:Bs,transparent:!0,depthWrite:!1,side:Ot,blending:I})),this.shield=new m(i(new wt(this.radius,48,32)),this.shieldMat),this.object.add(this.shield),this.cageMat=i(new $({color:t.color,wireframe:!0,transparent:!0,opacity:.12,toneMapped:!1,blending:I,depthWrite:!1})),this.cage=new m(i(new tt(this.radius*1.03,2)),this.cageMat),this.object.add(this.cage),this.ringMat=i(j(t.color,.32)),this.ring=new m(i(new U(this.radius*1.5,.34,6,96)),this.ringMat),this.ring.rotation.x=Math.PI/2.1,this.object.add(this.ring),this.coreMat=i(j(new y(t.color).lerp(new y(16777215),.45).getHex(),0)),this.core=new m(i(new tt(6.4,1)),this.coreMat),this.core.visible=!1,this.object.add(this.core)}object=new E;landmark;distance=0;state="idle";labelled=!1;maxHp=20;hp=20;shieldShare=.45;radius;label;shield;shieldMat;cage;cageMat;ring;ringMat;core;coreMat;hitFlash=0;hitAge=2;decryptTime=-1;activation=0;bin=[];get position(){return this.object.position}get decrypted(){return this.state==="decrypted"}get shielded(){return this.hp>this.maxHp*(1-this.shieldShare)}get healthPct(){return P(this.hp/this.maxHp,0,1)}get shieldPct(){const t=this.maxHp*this.shieldShare,e=this.hp-(this.maxHp-t);return P(e/t,0,1)}get corePct(){const t=this.maxHp*(1-this.shieldShare);return P(this.hp/t,0,1)}arm(t){this.maxHp=t,this.hp=t,this.state="engaged"}disarm(){this.state="idle",this.hp=this.maxHp,this.decryptTime=-1,this.core.visible=!1,this.coreMat.opacity=0,this.shieldMat.uniforms.uHealth.value=1,this.shield.visible=!0,this.cage.visible=!0}forceDecrypt(){this.state!=="decrypted"&&(this.hp=0,this.state==="idle"&&(this.state="engaged"),this.breachShield(),this.beginDecrypt())}markDecrypted(){this.state="decrypted",this.hp=0,this.decryptTime=0,this.shield.visible=!1,this.cage.visible=!1,this.core.visible=!0,this.coreMat.opacity=.9}hit(t,e){if(this.state==="decrypted"||this.state==="idle")return!1;const s=this.shielded;return this.hp=Math.max(0,this.hp-t),this.hitFlash=1,this.hitAge=0,this.shieldMat.uniforms.uHitPoint.value.copy(e).sub(this.object.position).normalize(),s&&!this.shielded&&this.breachShield(),this.hp<=0&&this.beginDecrypt(),!0}breachShield(){this.state="breached";const t=this.object.position;M.emit("node:breached",{id:this.def.id}),this.impacts.ring(t,this.radius*2.6,this.def.color,.7),this.impacts.ring(t,this.radius*1.6,16777215,.45),this.impacts.flash(t,this.radius*1.4,this.def.color,.3),this.particles.burst(t,{count:120,color:this.def.color,color2:16777215,speed:96,life:1.1,size:2.6,drag:1.5}),this.core.visible=!0}beginDecrypt(){this.state="decrypted",this.decryptTime=0;const t=this.object.position;this.impacts.explosion(t,12,this.def.color,16777215),this.impacts.ring(t,this.radius*5.5,16777215,1.1),this.impacts.ring(t,this.radius*4.2,this.def.color,.9),this.particles.burst(t,{count:260,color:16777215,color2:this.def.color,speed:150,life:1.6,size:3.4,drag:1.1}),this.particles.burst(t,{count:90,color:this.def.color,color2:1708080,speed:60,life:2.6,size:2,drag:.5,gravity:6})}update(t,e,s){const i=s.distanceTo(this.object.position),o=1-Gt(120,620,i);this.activation=A(this.activation,o,3,e),this.landmark.update(t,e,this.activation,this.decrypted),this.hitFlash>0&&(this.hitFlash=Math.max(0,this.hitFlash-e*4)),this.hitAge=Math.min(2,this.hitAge+e*1.6);const a=Gt(1500,700,i),n=Gt(520,260,i),r=this.labelled?1:0;if(this.label.sprite.material.opacity=P(a*(1-n)*r,0,1),this.label.sprite.position.y=52+Math.sin(t*.7)*1.4,this.label.sprite.scale.set(56,23,1),this.shieldMat.uniforms.uTime.value=t,this.shieldMat.uniforms.uFlash.value=this.hitFlash,this.shieldMat.uniforms.uHitAge.value=this.hitAge,this.state==="decrypted"){this.decryptTime+=e;const d=Math.min(1,this.decryptTime*1.4);this.shieldMat.uniforms.uHealth.value=0,this.shield.visible=!1,this.cage.visible=!1,this.core.visible=!0,this.coreMat.opacity=.24+.32*d,this.core.scale.setScalar(1+Math.sin(t*1.8)*.06+(1-d)*2.4),this.ringMat.opacity=.28+Math.sin(t*1.4)*.1,this.ring.scale.setScalar(1+(1-d)*.5)}else{const d=this.state==="idle"?1:this.shieldPct;this.shieldMat.uniforms.uHealth.value=.25+d*.75,this.cageMat.opacity=.04+d*.11+this.hitFlash*.25;const l=.9+d*.1;this.shield.scale.setScalar(l),this.cage.scale.setScalar(l),this.ringMat.opacity=.2+this.activation*.14+this.hitFlash*.35,this.state==="breached"&&(this.coreMat.opacity=.32+Math.sin(t*9)*.13+this.hitFlash*.28,this.core.scale.setScalar(1+Math.sin(t*7)*.12),Math.random()<e*16&&this.particles.burst(this.object.position,{count:3,color:16777215,color2:this.def.color,speed:44,life:.6,size:2,drag:2.2}))}this.core.rotation.y=t*.7,this.core.rotation.x=t*.4,this.cage.rotation.y=t*.16,this.cage.rotation.x=t*.09,this.ring.rotation.z=t*.22}dispose(){this.label.dispose(),this.landmark.dispose();for(const t of this.bin)t.dispose();this.bin.length=0}}const Is=`
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vColor = aColor;
    vTwinkle = 0.65 + 0.35 * sin(uTime * 1.4 + aPhase);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (260.0 / max(-mv.z, 1.0));
    gl_Position = projectionMatrix * mv;
  }
`,Os=`
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    // Soft core with a wide falloff halo.
    float core = smoothstep(0.5, 0.0, r);
    float halo = smoothstep(0.5, 0.15, r);
    gl_FragColor = vec4(vColor * (core * 0.55 + halo * 0.75) * vTwinkle, core * 0.9);
  }
`;class Hs{object;material;constructor(t,e){const s=Jt(20835),i=new Float32Array(t*3),o=new Float32Array(t*3),a=new Float32Array(t),n=new Float32Array(t),r=[new y(10475263),new y(16777215),new y(5104065),new y(16748479),new y(16767392)];for(let l=0;l<t;l++){i[l*3+0]=(s()-.5)*2600,i[l*3+1]=(s()-.5)*1100,i[l*3+2]=s()*-2600+400;const u=r[s()*r.length|0],g=.26+s()*.44;o[l*3+0]=u.r*g,o[l*3+1]=u.g*g,o[l*3+2]=u.b*g,a[l]=1.2+s()*s()*2.8,n[l]=s()*Math.PI*2}const d=new vt;d.setAttribute("position",new H(i,3)),d.setAttribute("aColor",new H(o,3)),d.setAttribute("aSize",new H(a,1)),d.setAttribute("aPhase",new H(n,1)),this.material=new B({uniforms:{uTime:{value:0},uPixelRatio:{value:e}},vertexShader:Is,fragmentShader:Os,transparent:!0,depthWrite:!1,blending:I}),this.object=new be(d,this.material),this.object.frustumCulled=!1}update(t,e){this.material.uniforms.uTime.value=t,this.material.uniforms.uPixelRatio.value=e}dispose(){this.object.geometry.dispose(),this.material.dispose()}}const V=54,ct=3e3,Gs=new p(0,1,0),Tt=()=>({position:new p,tangent:new p(0,0,-1),right:new p(1,0,0),up:new p(0,1,0)});class Ns{curve;length;sectorDistance=[];cumulative;samples=[];tmpA=new p;constructor(){const t=[new p(0,14,150),...T.map(o=>new p(...o.position))],e=t[t.length-1];t.push(new p(e.x,e.y+30,e.z-420)),this.curve=new Ye(t,!1,"catmullrom",.5),this.cumulative=new Float32Array(ct+1);let s=0,i=null;for(let o=0;o<=ct;o++){const a=this.curve.getPoint(o/ct);this.samples.push(a),i&&(s+=a.distanceTo(i)),this.cumulative[o]=s,i=a}this.length=s;for(const o of T){const a=this.tmpA.set(...o.position);let n=0,r=1/0;for(let d=0;d<=ct;d++){const l=this.samples[d].distanceToSquared(a);l<r&&(r=l,n=d)}this.sectorDistance.push(this.cumulative[n])}}tAt(t){const e=Math.max(0,Math.min(this.length,t));let s=0,i=ct;for(;s<i;){const d=s+i>>1;this.cumulative[d]<e?s=d+1:i=d}const o=Math.max(1,s),a=this.cumulative[o-1],n=this.cumulative[o],r=n>a?(e-a)/(n-a):0;return(o-1+r)/ct}poseAt(t,e){const s=this.tAt(t);return this.curve.getPoint(s,e.position),this.curve.getTangent(s,e.tangent).normalize(),e.right.crossVectors(e.tangent,Gs),e.right.lengthSq()<1e-6&&e.right.set(1,0,0),e.right.normalize(),e.up.crossVectors(e.right,e.tangent).normalize(),e}approachDistance(t,e){return Math.max(0,this.sectorDistance[t]-e)}dispose(){this.samples.length=0}}const ot=360,Us=24,Vs=`
  attribute float aRun;
  attribute float aSide;
  uniform float uHalfWidth;
  varying vec2 vGrid;
  varying float vDepth;

  void main() {
    // uv.x is normalised across the ribbon (-1 at the left hem, +1 at the
    // right); vGrid is in metres so the rules stay square whatever the spline
    // is doing. Conflating the two is what made the first version invisible —
    // the edge fade read a 360-metre coordinate as a 0..1 ratio and clamped
    // every fragment's alpha to zero.
    // aSide is -1 at the left hem and +1 at the right. Deliberately a custom
    // attribute rather than the built-in uv: three only guarantees uv is
    // declared for materials it believes need texture coordinates, and a custom
    // shader leaning on it is one release away from silently receiving nothing
    // — which is exactly what happened here. It zeroed the edge fade, so the
    // whole surface discarded every fragment it drew.
    vGrid = vec2(aSide * uHalfWidth, aRun);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,$s=`
  precision highp float;

  uniform vec3 uColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uMinor;
  uniform float uMajor;
  uniform float uPulse;

  varying vec2 vGrid;
  varying float vDepth;

  /*
   * Screen-space-derivative antialiased rules.
   *
   * The clamp on the filter width is load-bearing. A floor is viewed at a
   * grazing angle almost everywhere, where fwidth explodes and the smoothstep
   * widens until every line washes out to nothing — which is exactly why the
   * first version of this surface rendered as an invisible plane. Capping the
   * filter keeps the far half of the corridor drawn instead of dissolved.
   */
  float rule(vec2 p, float spacing, float lineWidth) {
    // Distance, in metres, to the nearest rule on each axis.
    vec2 q = abs(fract(p / spacing - 0.5) - 0.5) * spacing;
    // Filter width, clamped at both ends. The lower bound matters because a
    // zero derivative collapses the smoothstep; the upper bound matters because
    // a floor is viewed at a grazing angle almost everywhere, where fwidth
    // explodes and every line washes out to nothing.
    vec2 w = clamp(fwidth(p) * lineWidth, vec2(0.4), vec2(spacing * 0.35));
    // Note the edge order: smoothstep is undefined when edge0 >= edge1, and
    // writing it backwards is why the first version of this surface discarded
    // every fragment it drew.
    vec2 l = 1.0 - smoothstep(vec2(0.0), w, q);
    return max(l.x, l.y);
  }

  void main() {
    float minor = rule(vGrid, uMinor, 1.2);
    float major = rule(vGrid, uMajor, 1.6);

    // A band of light travelling down the corridor: data moving through the
    // structure, and a second, slower speed cue underneath the gates.
    float band = 0.5 + 0.5 * sin(vGrid.y * 0.02 - uTime * 1.6);

    // Pull the surface back very close to the lens so it never slaps across the
    // camera, and let fog hide the far hem. There is deliberately no fade based
    // on distance across the ribbon: several attempts at one all ended up
    // multiplying the whole surface by zero and rendering nothing at all, and a
    // hem that fog already swallows is not worth that risk.
    float near = smoothstep(8.0, 55.0, vDepth);

    // Additive, with every term folded into the colour and alpha pinned at 1.
    //
    // This surface is the largest object in the scene and it went through
    // several rounds of rendering as literally nothing, each time because one
    // factor in an alpha product had quietly gone to zero and taken the whole
    // thing with it. Additive intensity fails gracefully: a term that drops too
    // low makes the grid dim, never absent, and there is no discard to hide
    // behind. It is also how every other glowing surface here is drawn.
    float strength = (0.035 + minor * 0.22 + major * 0.55) * near * uOpacity;
    strength *= 0.65 + 0.35 * band;

    // Fog attenuates an additive surface rather than tinting it — mixing toward
    // the fog colour would *add* haze in the distance instead of removing it.
    float fogFactor = 1.0 - exp(-pow(uFogDensity * vDepth, 2.0));
    strength *= 1.0 - clamp(fogFactor, 0.0, 1.0);

    vec3 col = uColor * (0.5 + major * 0.9 + band * 0.35) * strength;
    // The floor moves with the score: every kick lifts the major rules most and
    // the minor ones a little, so the grid breathes in time without the whole
    // surface flashing.
    col *= 1.0 + uPulse * (0.25 + major * 0.9);

    gl_FragColor = vec4(col, 1.0);
  }
`;class Ws{object=new E;surfaces=[];accent=new y(5104065);constructor(t){this.surfaces.push(this.build(t,-100,1,26,130)),this.surfaces.push(this.build(t,V+104,.26,40,200));for(const e of this.surfaces)this.object.add(e.mesh)}build(t,e,s,i,o){const a=Tt(),n=Math.max(2,Math.floor(t.length/Us)),r=new Float32Array((n+1)*2*3),d=new Float32Array((n+1)*2),l=new Float32Array((n+1)*2),u=[],g=new p;for(let x=0;x<=n;x++){const S=x/n*t.length;t.poseAt(S,a),g.copy(a.position).addScaledVector(a.up,e);const b=x*6;if(r[b+0]=g.x-a.right.x*ot,r[b+1]=g.y-a.right.y*ot,r[b+2]=g.z-a.right.z*ot,r[b+3]=g.x+a.right.x*ot,r[b+4]=g.y+a.right.y*ot,r[b+5]=g.z+a.right.z*ot,d[x*2+0]=-1,d[x*2+1]=1,l[x*2+0]=S,l[x*2+1]=S,x<n){const k=x*2;u.push(k,k+1,k+2,k+1,k+3,k+2)}}const f=new vt;f.setAttribute("position",new H(r,3)),f.setAttribute("aSide",new H(d,1)),f.setAttribute("aRun",new H(l,1)),f.setIndex(u);const w=new B({uniforms:{uColor:{value:new y(5104065)},uFogColor:{value:new y(329487)},uFogDensity:{value:0},uTime:{value:0},uOpacity:{value:s},uMinor:{value:i},uMajor:{value:o},uHalfWidth:{value:ot},uPulse:{value:0}},vertexShader:Vs,fragmentShader:$s,transparent:!0,depthWrite:!1,blending:I,side:Ot}),v=new m(f,w);return v.frustumCulled=!1,v.renderOrder=-10,{mesh:v,mat:w}}update(t,e,s,i,o=0){this.accent.copy(e).multiplyScalar(.55);for(const a of this.surfaces)a.mat.uniforms.uTime.value=t,a.mat.uniforms.uColor.value.lerp(this.accent,.06),a.mat.uniforms.uFogColor.value.copy(s),a.mat.uniforms.uFogDensity.value=i,a.mat.uniforms.uPulse.value=o}dispose(){for(const t of this.surfaces)t.mesh.geometry.dispose(),t.mat.dispose()}}const qs=new y(5925508),Nt=58,Ut=V+15,Pt=360;class Xs{object=new E;gates;ribs;debris;gateMat;ribMat;debrisMat;gateGeo;ribGeo;debrisGeo;debrisSeeds;m=new bt;q=new Q;v=new p;up=new p(0,1,0);scaleVec=new p;axis=new p(0,0,1);pose=Tt();constructor(t){const e=Math.floor(t.length/Nt);this.gateGeo=new U(Ut,.42,5,64),this.gateMat=new $({transparent:!0,opacity:.3,depthWrite:!1,blending:I,toneMapped:!1});const s=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying float vViewDepth;`).replace("#include <fog_vertex>",`#include <fog_vertex>
	vViewDepth = -mvPosition.z;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying float vViewDepth;`).replace("#include <opaque_fragment>",`	diffuseColor.a *= smoothstep(26.0, 150.0, vViewDepth) * (1.0 - smoothstep(1100.0, 1900.0, vViewDepth));
#include <opaque_fragment>`)};this.gateMat.onBeforeCompile=s,this.ribMat=new $({transparent:!0,opacity:.22,depthWrite:!1,blending:I,toneMapped:!1}),this.ribMat.onBeforeCompile=s;const i=[],o=[],a=new y,n=new y;for(let l=0;l<e;l++){const u=(l+.5)*Nt;t.poseAt(u,this.pose);const{a:g,b:f,f:w}=Xt(t,u);a.set(T[g].color),n.set(T[f].color);const v=a.clone().lerp(n,w);if(t.sectorDistance.some(b=>Math.abs(b-u)<130))continue;const S=new Q().setFromUnitVectors(this.axis,this.pose.tangent);if(i.push({pos:this.pose.position.clone(),quat:S,color:v}),l%2===0)for(const[b,k]of[[.72,.72],[-.72,.72],[.72,-.72],[-.72,-.72]]){const D=this.pose.position.clone().addScaledVector(this.pose.right,b*Ut).addScaledVector(this.pose.up,k*Ut);o.push({pos:D,quat:S,color:v,len:Nt*1.9})}}this.gates=new X(this.gateGeo,this.gateMat,Math.max(1,i.length)),this.gates.name="corridor:gates",this.gates.frustumCulled=!1,i.forEach((l,u)=>{this.m.compose(l.pos,l.quat,this.scaleVec.set(1,1,1)),this.gates.setMatrixAt(u,this.m),this.gates.setColorAt(u,l.color)}),this.gates.instanceMatrix.needsUpdate=!0,this.gates.instanceColor&&(this.gates.instanceColor.needsUpdate=!0),this.object.add(this.gates),this.ribGeo=new L(.5,.5,1),this.ribs=new X(this.ribGeo,this.ribMat,Math.max(1,o.length)),this.ribs.name="corridor:ribs",this.ribs.frustumCulled=!1,o.forEach((l,u)=>{this.m.compose(l.pos,l.quat,this.scaleVec.set(1,1,l.len)),this.ribs.setMatrixAt(u,this.m),this.ribs.setColorAt(u,l.color)}),this.ribs.instanceMatrix.needsUpdate=!0,this.ribs.instanceColor&&(this.ribs.instanceColor.needsUpdate=!0),this.object.add(this.ribs),this.debrisGeo=new Qe(1,0),this.debrisMat=new $({transparent:!0,opacity:.2,depthWrite:!1,toneMapped:!1}),this.debris=new X(this.debrisGeo,this.debrisMat,Pt),this.debris.instanceMatrix.setUsage(ft),this.debris.name="corridor:debris",this.debris.frustumCulled=!1;const r=Jt(40511);this.debrisSeeds=new Float32Array(Pt*6);const d=new y;for(let l=0;l<Pt;l++){const u=r()*t.length;t.poseAt(u,this.pose);const g=r()*Math.PI*2,f=V+40+r()*320,w=this.pose.position.clone().addScaledVector(this.pose.right,Math.cos(g)*f).addScaledVector(this.pose.up,Math.sin(g)*f*.62);this.debrisSeeds[l*6+0]=w.x,this.debrisSeeds[l*6+1]=w.y,this.debrisSeeds[l*6+2]=w.z,this.debrisSeeds[l*6+3]=r()*Math.PI*2,this.debrisSeeds[l*6+4]=1.4+r()*r()*8,this.debrisSeeds[l*6+5]=.1+r()*.4;const{a:v}=Xt(t,u);d.set(T[v].color).lerp(qs,.68).multiplyScalar(.35+r()*.5),this.debris.setColorAt(l,d)}this.debris.instanceColor&&(this.debris.instanceColor.needsUpdate=!0),this.object.add(this.debris)}update(t){this.gateMat.opacity=.24+Math.sin(t*.9)*.05,this.ribMat.opacity=.16+Math.sin(t*.9+1)*.04;for(let e=0;e<Pt;e++){const s=e*6,i=this.debrisSeeds[s+3],o=this.debrisSeeds[s+4],a=this.debrisSeeds[s+5];this.v.set(this.debrisSeeds[s+0],this.debrisSeeds[s+1]+Math.sin(t*.2+i)*4,this.debrisSeeds[s+2]),this.q.setFromAxisAngle(this.up,t*a+i),this.m.compose(this.v,this.q,this.scaleVec.setScalar(o)),this.debris.setMatrixAt(e,this.m)}this.debris.instanceMatrix.needsUpdate=!0}dispose(){this.gateGeo.dispose(),this.ribGeo.dispose(),this.debrisGeo.dispose(),this.gateMat.dispose(),this.ribMat.dispose(),this.debrisMat.dispose(),this.gates.dispose(),this.ribs.dispose(),this.debris.dispose()}}function Xt(c,t){const e=c.sectorDistance;if(t<=e[0])return{a:0,b:0,f:0};for(let s=0;s<e.length-1;s++)if(t<=e[s+1]){const i=(t-e[s])/Math.max(1,e[s+1]-e[s]);return{a:s,b:s+1,f:i}}return{a:e.length-1,b:e.length-1,f:0}}const Rt=[{sector:"origin",lead:185,nodeHp:11,nodeName:"ORIGIN CIPHER",brief:"First contact. Light resistance — use it to learn the guns.",waves:[{at:.1,units:[{kind:"drone",count:3}],label:"Clear the scout drones"},{at:.5,units:[{kind:"drone",count:4}],label:"Clear the second flight"}]},{sector:"ventures",lead:300,nodeHp:20,nodeName:"LEDGER VAULT",brief:"Twin towers ahead. Keep moving as the lancers charge.",waves:[{at:.14,units:[{kind:"drone",count:5}],label:"Clear the picket line"},{at:.52,units:[{kind:"lancer",count:3},{kind:"drone",count:3}],label:"Break the charge run"}]},{sector:"forge",lead:330,nodeHp:26,nodeName:"FORGE CORE",brief:"Automated defences. They shoot back — keep moving.",waves:[{at:.14,units:[{kind:"sentry",count:3}],label:"Silence the sentries"},{at:.5,units:[{kind:"weaver",count:5},{kind:"lancer",count:2}],label:"Cut through the swarm"}]},{sector:"arcade",lead:340,nodeHp:30,nodeName:"CABINET MAINFRAME",brief:"Attract mode is over. This one plays back.",waves:[{at:.13,units:[{kind:"weaver",count:6}],label:"Clear the formation"},{at:.5,units:[{kind:"lancer",count:4},{kind:"sentry",count:2}],label:"Survive the boss rush"}]},{sector:"track",lead:350,nodeHp:33,nodeName:"ARCHIVE SPINE",brief:"Listen for the kick drum as the sentries close in.",waves:[{at:.13,units:[{kind:"sentry",count:4}],label:"Suppress the archive guns"},{at:.5,units:[{kind:"drone",count:6},{kind:"weaver",count:4}],label:"Push through the screen"}]},{sector:"uplink",lead:360,nodeHp:38,nodeName:"UPLINK RELAY",brief:"Last gate. Open the relay and the channel is yours.",waves:[{at:.12,units:[{kind:"lancer",count:4},{kind:"weaver",count:4}],label:"Clear the approach"},{at:.5,units:[{kind:"sentry",count:3},{kind:"drone",count:5},{kind:"lancer",count:2}],label:"Hold the line"}]}],dt={drone:{hp:1,size:3.6,speed:26,fireRate:0,xp:8,color:16726822},weaver:{hp:2,size:3.4,speed:40,fireRate:0,xp:12,color:16734750},lancer:{hp:2,size:4.4,speed:82,fireRate:0,xp:16,color:16723786},sentry:{hp:4,size:5.6,speed:16,fireRate:1.9,xp:22,color:16719677}};class Ks{constructor(t,e=1){this.detail=e;const s=i=>(this.bin.push(i),i);T.forEach((i,o)=>{const a=Rt[o],n=t.sectorDistance[o],r=o===0?0:Math.max(0,t.sectorDistance[o-1]+120),d=n+150,l=Math.max(120,d-r),u=Jt(4660+o*7919),g=s(ut({color:new y(i.color).lerp(new y(2765638),.45).getHex(),base:659226,rim:.62,power:2.6,glow:.015,scan:!0})),f=Ys(i.form).map(C=>{const F=s(C);return F.computeBoundingSphere(),F}),w=f.map(C=>C.boundingSphere?.radius??20),v=Math.round((a.lead>0?96:68)*this.detail),x=Math.ceil(v/f.length)+4,S=f.map((C,F)=>{const O=new X(C,g,x);return O.name=`env:props:${i.id}:${F}`,O.frustumCulled=!1,O}),b=f.map(()=>0);for(let C=0;C<v;C++){const F=(C+.5)/v,O=r+l*F;if(t.sectorDistance.some(Te=>Math.abs(Te-O)<110))continue;t.poseAt(O,this.pose);const W=C%f.length,Z=Qs(i.form,u),_t=C%2===0?1:-1,Ht=w[W]*Math.max(Z.x,Z.y,Z.z),Se=V+82+Ht+u()*u()*260,ke=-V-20+u()*u()*150;this.p.copy(this.pose.position).addScaledVector(this.pose.right,_t*Se).addScaledVector(this.pose.up,ke),this.q.setFromUnitVectors(this.axisZ,this.pose.tangent),this.euler.set(0,(u()-.5)*1.2,(u()-.5)*.22),this.q.multiply(new Q().setFromEuler(this.euler)),this.m.compose(this.p,this.q,Z),b[W]<x&&S[W].setMatrixAt(b[W]++,this.m)}S.forEach((C,F)=>{C.count=b[F],C.instanceMatrix.needsUpdate=!0,this.object.add(C)});let k=null,D=null;if(i.form==="reactor"||i.form==="beacon"||i.form==="spine"){D=s(j(i.color,.13));const C=s(Zs(i.form)),F=Math.max(3,Math.round(6*this.detail));k=new X(C,D,F),k.name=`env:arches:${i.id}`,k.frustumCulled=!1;let O=0;for(let W=0;W<F;W++){const Z=r+l*((W+.6)/F);if(t.sectorDistance.some(Ht=>Math.abs(Ht-Z)<110))continue;t.poseAt(Z,this.pose),this.q.setFromUnitVectors(this.axisZ,this.pose.tangent);const _t=1+W*.06;this.m.compose(this.pose.position,this.q,this.s.set(_t,_t,1)),k.setMatrixAt(O++,this.m)}k.count=O,k.instanceMatrix.needsUpdate=!0,this.object.add(k)}const q=s(j(i.color,.26)),ht=s(new wt(1,6,5)),et=Math.round(70*this.detail),K=new X(ht,q,et);K.name=`env:accents:${i.id}`,K.frustumCulled=!1;for(let C=0;C<et;C++){const F=r+l*u();t.poseAt(F,this.pose);const O=u()*Math.PI*2,W=V+16+u()*190;this.p.copy(this.pose.position).addScaledVector(this.pose.right,Math.cos(O)*W).addScaledVector(this.pose.up,Math.sin(O)*W*.7);const Z=.5+u()*1.6;this.m.compose(this.p,this.q.identity(),this.s.setScalar(Z)),K.setMatrixAt(C,this.m)}K.instanceMatrix.needsUpdate=!0,this.object.add(K),this.bands.push({def:i,props:S,arches:k,mats:[g],archMat:D,accents:K,accentMat:q,rim:.62,glow:.015})})}combat=0;object=new E;bands=[];bin=[];m=new bt;q=new Q;s=new p;p=new p;euler=new we;pose=Tt();axisZ=new p(0,0,1);get combatLevel(){return this.combat}update(t,e=0,s=!1){const i=s?1:0;this.combat+=(i-this.combat)*Math.min(1,e*2.2);const o=1-this.combat*.42,a=1-this.combat*.55;for(const n of this.bands){for(const r of n.mats)r.uniforms.uTime.value=t,r.uniforms.uRim.value=n.rim*o,r.uniforms.uGlow.value=n.glow*o;n.archMat&&(n.archMat.opacity=(.09+Math.sin(t*.7+n.def.index)*.035)*a),n.accentMat&&(n.accentMat.opacity=(.19+Math.sin(t*2.1+n.def.index*1.7)*.08)*a)}}dispose(){for(const t of this.bands){for(const e of t.props)e.dispose();t.arches?.dispose(),t.accents?.dispose()}for(const t of this.bin)t.dispose();this.bin.length=0}}function st(c,t,e,s=6,i=0){const o=new N(t,c,e,s,2);return i!==0&&o.rotateY(i),o}function Ys(c){switch(c){case"knot":return[new St(7,34,5,1),new pt(9,0),new N(1.4,5.5,40,5)];case"twin":return[st(11,7,78,4,Math.PI/4),st(13,8,62,6),st(20,16,30,8,.2)];case"reactor":return[new ge(6,26,5,10),new U(14,3.2,6,20),st(7,5,44,6)];case"cabinet":return[st(18,15,22,4,Math.PI/4),st(11,7,32,5),new N(1.6,1.6,42,8)];case"spine":return[st(26,22,3.2,8),st(9,6,34,6),new U(19,1.8,5,12)];case"beacon":return[new N(.8,3.2,66,7),new St(11,18,7,1,!0),new tt(7,0)]}}function Qs(c,t){const e=.6+t()*.85;switch(c){case"twin":return new p(e,.6+t()*1.6,e);case"spine":return new p(.7+t()*.9,e,.7+t()*.7);case"beacon":return new p(e,.5+t()*1.5,e);default:return new p(e,e,e)}}function Zs(c){switch(c){case"reactor":return new U(V+46,4.2,6,40);case"spine":return new U(V+52,2.4,4,6);default:return new U(V+58,1.8,4,32)}}const Js=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    // Skybox: strip translation, keep rotation, force to the far plane.
    vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
    gl_Position = p.xyww;
  }
`,ti=`
  precision highp float;

  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uDeep;
  uniform float uTime;
  uniform float uDensity;
  uniform vec3 uEye;
  varying vec3 vDir;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0, 0, 0)), hash(i + vec3(1, 0, 0)), f.x),
          mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
          mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);

    // Very slow drift keeps the sky alive without ever drawing attention.
    /*
     * Parallax.
     *
     * A skybox is pinned to the camera's rotation and nothing else, so for the
     * whole length of a six-sector flight the backdrop is rigid: the ship moves
     * thousands of units and the sky behind it does not shift by a pixel. That
     * is why the corridor read as objects in a void — everything with depth cues
     * was in the foreground, and the largest surface in frame was flat.
     *
     * True parallax is impossible on a sphere at the far plane, but the noise
     * field it samples is volumetric, so drifting the sample point with the
     * camera gives the same read for one uniform.
     *
     * The rates matter more than the magnitude. The deep cloud barely moves,
     * which is correct — a nebula light-years out should not swim past the
     * canopy — while the filaments drift an order of magnitude faster. It is
     * that *difference* the eye reads as distance, not the absolute motion, so
     * the sky stays still enough to feel vast and still shifts enough that you
     * can tell you are travelling through it rather than dragging it along.
     */
    vec3 drift = uEye * 0.00045;
    vec3 p = d * 2.2 + drift + vec3(0.0, 0.0, uTime * 0.006);

    float base = fbm(p);
    // Domain warp: feed the first field back in to get filaments and voids
    // instead of the cotton-wool look plain fbm gives you.
    float wisp = fbm(p * 2.6 + drift * 4.0 + vec3(base * 2.4));

    /*
     * Thresholds are the whole ballgame here, and this shader has now been
     * wrong in both directions.
     *
     * Too generous and cloud covers the sky; since the sky sits behind
     * everything, bloom then lifts the entire frame into a pale wash and every
     * neon edge disappears into it. Too mean — which is what shipped after that
     * correction — and the fbm never clears the threshold at all, so an entire
     * noise field costs its shader time and renders as flat black. A reviewer
     * described the backdrop as "just a static starfield", which was a fair
     * description of a nebula that was not being drawn.
     *
     * These values are tuned to sit *under* the bloom threshold at their
     * brightest, so the nebula reads as depth rather than as a light source.
     */
    float cloud = pow(clamp(base * 1.1 + wisp * 0.4 - 0.52, 0.0, 1.0), 2.0) * uDensity;
    float hot = pow(clamp(wisp * 1.6 - 0.74, 0.0, 1.0), 2.6);

    // Ridged filaments: folding the noise about its midpoint turns soft blobs
    // into strands, which is what actually reads as a nebula rather than fog.
    float ridge = 1.0 - abs(wisp * 2.0 - 1.0);
    ridge = pow(clamp(ridge, 0.0, 1.0), 3.5) * cloud;

    /*
     * The galactic band.
     *
     * This is the difference between "a noise field" and "a place". A nebula
     * field with even coverage reads as haze no matter how much structure the
     * fbm carries, because nothing in it establishes an orientation or a scale
     * — the eye has no lane to follow. Real skies have a plane: a dense, tilted
     * belt of dust running across them, thinning out either side. Concentrating
     * the same amount of cloud into a belt costs nothing extra and gives the
     * corridor an implied up, a horizon and a direction of travel.
     *
     * Tilted off-axis so it never looks like a horizontal gradient, and
     * softened by the noise itself so the edges are ragged rather than banded.
     */
    vec3 planeAxis = normalize(vec3(0.19, 0.94, -0.28));
    float off = dot(d, planeAxis);
    float belt = 1.0 - smoothstep(0.0, 0.62, abs(off) - wisp * 0.13);
    belt = pow(clamp(belt, 0.0, 1.0), 1.6);

    // Voids matter as much as clouds: without genuinely empty sky the belt has
    // nothing to be dense against.
    cloud *= 0.28 + belt * 1.15;
    hot *= 0.2 + belt * 1.5;
    ridge *= 0.25 + belt * 1.4;

    // A cool rim well off the plane, so the empty half of the sky is not simply
    // black — it is the far side of the same volume.
    float rim = pow(clamp(abs(off), 0.0, 1.0), 2.2) * 0.16;

    vec3 col = uDeep * (0.68 + belt * 0.55);
    col += uColorA * cloud * 1.05;
    col += uColorA * rim;
    col += uColorB * hot * 0.95;
    col += uColorB * ridge * 0.6;

    /*
     * Distant unresolved star haze.
     *
     * This was sampled at near-pixel frequency, which is the difference between
     * "stars too far to resolve" and "sensor noise": at 620 cells the specks
     * were smaller than a pixel and dense enough that a reviewer read the whole
     * boosted frame as compression artefacts sitting on top of the scene. It
     * also doubled up with the real starfield, which is already drawing stars.
     *
     * Sparser and larger. Fewer cells clear the threshold, each one is big
     * enough to read as a point of light, and the field beneath stays haze.
     */
    float grain = hash(floor(d * 300.0));
    col += vec3(0.85, 0.9, 1.0) * pow(grain, 110.0) * 0.7;

    gl_FragColor = vec4(col, 1.0);
  }
`;class ei{object;material;targetA=new y(1911395);targetB=new y(5104065);targetDeep=new y(263436);constructor(t=1){this.material=new B({uniforms:{uColorA:{value:new y(1911395)},uColorB:{value:new y(5104065)},uDeep:{value:new y(263436)},uTime:{value:0},uDensity:{value:t},uEye:{value:new p}},vertexShader:Js,fragmentShader:ti,side:Ze,depthWrite:!1,depthTest:!1,toneMapped:!1}),this.object=new m(new wt(1,32,20),this.material),this.object.frustumCulled=!1,this.object.renderOrder=-1e3}setPalette(t,e,s){this.targetA.set(t),this.targetB.set(e),this.targetDeep.set(s)}setDensity(t){this.material.uniforms.uDensity.value=t}update(t,e,s){this.material.uniforms.uTime.value=t,s&&this.material.uniforms.uEye.value.copy(s);const i=Math.min(1,e*1.1);this.material.uniforms.uColorA.value.lerp(this.targetA,i),this.material.uniforms.uColorB.value.lerp(this.targetB,i),this.material.uniforms.uDeep.value.lerp(this.targetDeep,i)}dispose(){this.object.geometry.dispose(),this.material.dispose()}}const si=new y(16777215),le={origin:16727425,ventures:6003967,forge:16757844,arcade:5104065,track:16738877,uplink:9133302},ce={origin:330260,ventures:1312277,forge:722464,arcade:1445125,track:264988,uplink:200975};class ii{group=new E;sectors=[];route;starfield;causeway;corridor;environment;nebula;colA=new y;colB=new y;accent=new y;deep=new y;cloud=new y;hotCloud=new y;emission=new y;fogTint=new y;fog;constructor(t,e,s,i,o,a){this.route=new Ns;for(const n of T){const r=new Rs(n,e,s);this.sectors.push(r),this.group.add(r.object)}this.sectors.forEach((n,r)=>{n.distance=this.route.sectorDistance[r]}),this.nebula=new ei(a>.6?1:.75),t.add(this.nebula.object),this.starfield=new Hs(i,o),this.group.add(this.starfield.object),this.causeway=new Ws(this.route),this.group.add(this.causeway.object),this.corridor=new Xs(this.route),this.group.add(this.corridor.object),this.environment=new Ks(this.route,a),this.group.add(this.environment.object),this.fog=new Je(329487,.0012),t.fog=this.fog}get combat(){return this.environment.combatLevel}setLabelled(t){this.sectors.forEach((e,s)=>{e.labelled=s===t})}sector(t){return this.sectors.find(e=>e.def.id===t)}paletteAt(t){const{a:e,b:s,f:i}=Xt(this.route,t);return this.colA.set(T[e].color),this.colB.set(T[s].color),this.accent.copy(this.colA).lerp(this.colB,i),this.deep.set(ce[T[e].id]).lerp(new y(ce[T[s].id]),i),this.emission.set(le[T[e].id]).lerp(new y(le[T[s].id]),i),{accent:this.accent,deep:this.deep,hot:this.emission}}update(t,e,s,i,o=!1,a=0){this.starfield.update(t,i),this.corridor.update(t),this.environment.update(t,e,o);const{accent:n,deep:r,hot:d}=this.paletteAt(s.distance);this.cloud.copy(n).multiplyScalar(.46),this.hotCloud.copy(d).lerp(si,.18).multiplyScalar(.62),this.nebula.setPalette(this.cloud.getHex(),this.hotCloud.getHex(),r.getHex()),this.nebula.update(t,e,s.object.position),this.fogTint.copy(r).lerp(n,.1).multiplyScalar(.8),this.fog.color.lerp(this.fogTint,Math.min(1,e*1.2)),ks(this.fog.color,this.fog.density),this.causeway.update(t,n,this.fog.color,this.fog.density,a);for(const l of this.sectors)l.update(t,e,s.object.position);return n}dispose(){for(const t of this.sectors)t.dispose();this.starfield.dispose(),this.causeway.dispose(),this.corridor.dispose(),this.environment.dispose(),this.nebula.dispose(),Fs()}}class oi{constructor(t,e,s,i=.6){this.segments=t,this.width=e,this.minStep=i;const o=t*2;this.pos=new Float32Array(o*3),this.prog=new Float32Array(o);for(let n=0;n<t;n++)this.points.push(new p);const a=[];for(let n=0;n<t-1;n++){const r=n*2;a.push(r,r+1,r+2,r+1,r+3,r+2)}this.geo=new vt,this.geo.setAttribute("position",new H(this.pos,3)),this.geo.setAttribute("aProg",new H(this.prog,1)),this.geo.setIndex(a),this.geo.setDrawRange(0,0),this.mat=new B({uniforms:{uColor:{value:new y(s)},uHot:{value:new y(16777215)},uIntensity:{value:1}},vertexShader:`
        attribute float aProg;
        varying float vProg;
        varying float vDepth;
        void main() {
          vProg = aProg;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vDepth = -mv.z;
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        precision highp float;
        uniform vec3 uColor;
        uniform vec3 uHot;
        uniform float uIntensity;
        varying float vProg;
        varying float vDepth;
        void main() {
          // vProg is 1 at the nozzle, 0 at the tail.
          float a = pow(vProg, 1.7);

          // The chase camera sits *behind* the ship, so the tail of this ribbon
          // runs straight through the lens — and a two-metre-wide strip a metre
          // from the near plane fills a third of the screen. Fading by view
          // depth is what keeps the trail a trail instead of a fog bank.
          a *= smoothstep(8.0, 34.0, vDepth);

          vec3 c = mix(uColor, uHot, pow(vProg, 3.0));
          gl_FragColor = vec4(c * (a * 2.2) * uIntensity, a * 0.85 * uIntensity);
        }
      `,transparent:!0,depthWrite:!1,blending:I,side:Ot}),this.object=new m(this.geo,this.mat),this.object.frustumCulled=!1}object;geo;mat;points=[];pos;prog;head=0;filled=0;tmpDir=new p;tmpSide=new p;toCam=new p;reset(t){for(const e of this.points)e.copy(t);this.head=0,this.filled=0,this.geo.setDrawRange(0,0)}setIntensity(t){this.mat.uniforms.uIntensity.value=t}update(t,e){const s=this.points[this.head];if(this.filled===0||s.distanceToSquared(t)>this.minStep*this.minStep?(this.head=(this.head+1)%this.segments,this.points[this.head].copy(t),this.filled=Math.min(this.segments,this.filled+1)):this.points[this.head].copy(t),this.filled<3){this.geo.setDrawRange(0,0);return}const i=e.getWorldPosition(this.toCam);for(let o=0;o<this.filled;o++){const a=(this.head-o+this.segments*2)%this.segments,n=this.points[a],r=(a-1+this.segments)%this.segments,d=(a+1)%this.segments;this.tmpDir.subVectors(this.points[d],this.points[r]),this.tmpDir.lengthSq()<1e-8&&this.tmpDir.set(0,0,1),this.tmpDir.normalize(),this.tmpSide.subVectors(i,n).cross(this.tmpDir),this.tmpSide.lengthSq()<1e-8&&this.tmpSide.set(1,0,0),this.tmpSide.normalize();const l=1-o/(this.filled-1),u=this.width*(.15+l*.85),g=o*6;this.pos[g+0]=n.x+this.tmpSide.x*u,this.pos[g+1]=n.y+this.tmpSide.y*u,this.pos[g+2]=n.z+this.tmpSide.z*u,this.pos[g+3]=n.x-this.tmpSide.x*u,this.pos[g+4]=n.y-this.tmpSide.y*u,this.pos[g+5]=n.z-this.tmpSide.z*u,this.prog[o*2+0]=l,this.prog[o*2+1]=l}this.geo.setDrawRange(0,(this.filled-1)*6),this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("aProg").needsUpdate=!0}dispose(){this.geo.dispose(),this.mat.dispose()}}const Mt=68,de=132,ai=34,ni=110,xt=62;class ri{object=new E;hull=new E;trail;distance=0;offset=new G;offsetVel=new G;speed=Mt;cruise=Mt;boostAmount=0;bank=0;nose=0;integrity=1;damageFlash=0;mercy=0;barrier=1/0;held=!1;boosting=!1;hold=!1;combat=0;recoil=0;pose=Tt();velocity=new p;prevPos=new p;basis=new bt;quat=new Q;tilt=new Q;euler=new we(0,0,0,"YXZ");tmp=new p;engines=[];bellMats=[];enginePlume;plumeMat;intakeMat;canards=[];disposables=[];muzzles=[new p(2.2,-.1,-2.4),new p(-2.2,-.1,-2.4)];constructor(t=5104065){const e=b=>(this.disposables.push(b),b),s=e(ut({color:t,base:461846,rim:1.3,power:2.2,glow:.05,panel:.85})),i=e(ut({color:t,base:395794,rim:.7,power:3,panel:1.2})),o=new m(e(new St(.88,6.2,5,1)),s);o.rotation.x=-Math.PI/2,o.rotation.z=Math.PI/10,o.position.z=-2.2,this.hull.add(o);const a=e(new L(.16,.22,5.4));for(const b of[1,-1]){const k=new m(a,s);k.position.set(b*.72,-.12,-1.9),k.rotation.y=b*.06,this.hull.add(k)}const n=new m(e(new L(.34,.5,4.6)),i);n.position.set(0,.62,1.1),this.hull.add(n);const r=new m(e(new N(.95,1.15,3.4,6,1)),s);r.rotation.x=Math.PI/2,r.position.z=1.4,this.hull.add(r),this.intakeMat=e(j(t,.42));const d=new m(e(new U(1.2,.14,6,24)),this.intakeMat);d.position.z=.1,this.hull.add(d);const l=new m(e(new wt(.62,18,12,0,Math.PI*2,0,Math.PI/2)),e(ut({color:6277352,base:662572,rim:.85,power:2.4,glow:.02,transparent:!0,opacity:.5})));l.position.set(0,.46,-1.1),l.scale.z=1.9,this.hull.add(l);const u=new ye;u.moveTo(0,-2.4),u.lineTo(.5,1.4),u.lineTo(3.9,2.5),u.lineTo(4.2,1.55),u.lineTo(1.5,-2.7),u.lineTo(0,-2.4);const g=e(new xe(u,{depth:.18,bevelEnabled:!1})),f=e(new L(.1,.1,4.2)),w=e(j(t,.44));for(const b of[1,-1]){const k=new m(g,i);k.rotation.x=-Math.PI/2,k.scale.x=b,k.position.set(0,-.12,0),this.hull.add(k);const D=new m(f,w);D.position.set(b*2.25,-.06,-.1),D.rotation.y=b*-.62,this.hull.add(D);const q=new E,ht=new m(e(new L(1.5,.1,.62)),i);ht.position.x=b*.75,q.add(ht),q.position.set(b*.85,.1,-2.5),this.canards.push(q),this.hull.add(q);const et=new m(e(new L(.14,1.3,1.5)),i);et.position.set(b*3.5,.5,1.1),et.rotation.z=b*.34,this.hull.add(et);const K=new m(e(new L(.12,.95,1.2)),i);K.position.set(b*1.5,-.62,1.9),K.rotation.z=b*-.55,this.hull.add(K);const C=new m(e(new N(.34,.44,2.1,10)),s);C.rotation.x=Math.PI/2,C.position.set(b*2.5,-.05,1.7),this.hull.add(C);const F=e(j(8382684,.4));this.bellMats.push({mat:F,base:.4});const O=new m(e(new $t(.42,18)),F);O.position.set(b*2.5,-.05,2.78),this.engines.push(O),this.hull.add(O)}const v=e(new L(.12,1.35,1.5));for(const b of[1,-1]){const k=new m(v,i);k.position.set(b*.7,.68,2.2),k.rotation.z=b*.28,this.hull.add(k)}const x=e(j(9433314,.44));this.bellMats.push({mat:x,base:.44});const S=new m(e(new $t(.72,20)),x);S.position.set(0,0,3.15),this.engines.push(S),this.hull.add(S),this.plumeMat=e(j(t,.22)),this.enginePlume=new m(e(new St(.5,3,12,1,!0)),this.plumeMat),this.enginePlume.rotation.x=-Math.PI/2,this.enginePlume.position.set(0,0,4.4),this.hull.add(this.enginePlume),this.hull.scale.setScalar(.62),this.object.add(this.hull),this.trail=new oi(46,.42,t,.9)}muzzle(t,e){return e.copy(this.muzzles[t%this.muzzles.length]).multiplyScalar(.62).applyMatrix4(this.object.matrixWorld)}forward(t){return t.set(0,0,-1).applyQuaternion(this.object.quaternion).normalize()}tail(t){return t.set(0,0,2.4).multiplyScalar(.62).applyMatrix4(this.object.matrixWorld)}reset(t,e){this.distance=e,this.offset.set(0,0),this.offsetVel.set(0,0),this.speed=Mt,this.cruise=Mt,this.boostAmount=0,this.bank=0,this.nose=0,this.hold=!1,this.sync(t,0),this.prevPos.copy(this.object.position),this.trail.reset(this.object.position)}kickback(){this.recoil=Math.min(.5,this.recoil+.22)}damage(t){return this.mercy>0?!1:(this.integrity=P(this.integrity-t,0,1),this.damageFlash=1,this.mercy=.9,!0)}step(t,e,s,i){this.mercy=Math.max(0,this.mercy-e),this.damageFlash=Math.max(0,this.damageFlash-e*1.5),this.mercy<=0&&(this.integrity=Math.min(1,this.integrity+e*.055)),this.boostAmount=A(this.boostAmount,this.hold?0:t.boost,4,e);let o;this.hold?o=0:t.brake?o=ai:o=this.cruise+Math.max(0,de-this.cruise)*this.boostAmount;const a=this.barrier-this.distance;a<90&&(o=Math.min(o,Math.max(0,a*.9))),this.held=a<3&&this.barrier!==1/0,this.speed=A(this.speed,o,this.hold?2.6:3.2,e),this.boosting=this.boostAmount>.35&&this.speed>this.cruise+1,this.speed<.05&&(this.speed=0),this.distance=Math.min(this.barrier,this.distance+this.speed*e);const n=t.steer*xt,r=t.pitch*xt*.82;this.offsetVel.x=A(this.offsetVel.x,this.hold?0:n,7,e),this.offsetVel.y=A(this.offsetVel.y,this.hold?0:r,7,e),this.offset.x+=this.offsetVel.x*e,this.offset.y+=this.offsetVel.y*e;const d=Math.hypot(this.offset.x,this.offset.y);if(d>V){const w=V/d;this.offset.x*=w,this.offset.y*=w;const v=this.offset.x/V,x=this.offset.y/V,S=this.offsetVel.x*v+this.offsetVel.y*x;S>0&&(this.offsetVel.x-=v*S,this.offsetVel.y-=x*S)}this.bank=A(this.bank,P(-this.offsetVel.x/xt,-1,1)*.78,6,e),this.nose=A(this.nose,P(this.offsetVel.y/xt,-1,1)*.34,6,e),this.sync(i,s),e>0&&this.velocity.subVectors(this.object.position,this.prevPos).multiplyScalar(1/e);const l=.42+this.boostAmount*.58+this.speed/de*.2;this.enginePlume.scale.set(.85+this.boostAmount*.25,.6+this.boostAmount*1.5,.85+this.boostAmount*.25);const u=1-this.combat*.5;this.plumeMat.opacity=(.07+this.boostAmount*.2)*(this.speed>1?1:.15)*u;for(const w of this.engines)w.scale.setScalar(.6+l*.35+Math.sin(s*26)*.035);for(const w of this.bellMats)w.mat.opacity=w.base*u;this.intakeMat.opacity=(.6+Math.sin(s*3.1)*.14+this.boostAmount*.3)*(1-this.combat*.35),this.canards.forEach((w,v)=>{w.rotation.x=this.bank*(v===0?.5:-.5)+this.nose*.4});const g=1-this.boostAmount*.7;this.hull.position.y=Math.sin(s*2.1)*.06*g,this.recoil=Math.max(0,this.recoil-e*3.2),this.hull.position.z=this.recoil;const f=Math.min(1,this.speed/24);this.trail.setIntensity((.14+l*.5)*f)}sync(t,e){t.poseAt(this.distance,this.pose);const s=this.pose;this.prevPos.copy(this.object.position),this.object.position.copy(s.position).addScaledVector(s.right,this.offset.x).addScaledVector(s.up,this.offset.y),this.tmp.copy(s.tangent).negate(),this.basis.makeBasis(s.right,s.up,this.tmp),this.quat.setFromRotationMatrix(this.basis);const i=P(this.offsetVel.x/xt,-1,1)*-.36;this.euler.set(this.nose,i,this.bank+Math.sin(e*1.3)*.012),this.tilt.setFromEuler(this.euler),this.object.quaternion.copy(this.quat).multiply(this.tilt),this.object.updateMatrixWorld(!0)}updateTrail(t){this.trail.update(this.tail(this.tmp),t)}get worldVelocity(){return this.velocity}dispose(){for(const t of this.disposables)t.dispose();this.disposables=[],this.trail.dispose()}}const Vt=66,hi=84;class li{constructor(t){this.camera=t}desired=new p;lookTarget=new p;lookCurrent=new p;shake=0;shakeDecay=1.8;lagX=0;lagY=0;back=17;high=4.2;tmp=new p;up=new p(0,1,0);initialised=!1;roll=0;fovKick=0;fovBase=Vt;addShake(t,e=1.8){this.shake=Math.min(1.6,this.shake+t),this.shakeDecay=e}kick(t){this.fovKick=Math.max(-16,Math.min(22,this.fovKick+t))}snap(t){this.lagX=t.offset.x,this.lagY=t.offset.y,this.compute(t),this.camera.position.copy(this.desired),this.lookCurrent.copy(this.lookTarget),this.up.copy(t.pose.up),this.camera.up.copy(this.up),this.camera.lookAt(this.lookCurrent),this.initialised=!0}compute(t){const e=t.pose;this.desired.copy(e.position).addScaledVector(e.tangent,-this.back).addScaledVector(e.right,this.lagX).addScaledVector(e.up,this.lagY+this.high),this.lookTarget.copy(e.position).addScaledVector(e.tangent,46).addScaledVector(e.right,t.offset.x*.72).addScaledVector(e.up,t.offset.y*.72+1.6)}update(t,e,s){if(!this.initialised){this.snap(t);return}if(this.lagX=A(this.lagX,t.offset.x,6.5,e),this.lagY=A(this.lagY,t.offset.y,7.5,e),this.back=A(this.back,17+t.boostAmount*7.5,3.4,e),this.high=A(this.high,4.2-t.boostAmount*1.1,3.4,e),this.compute(t),this.camera.position.x=A(this.camera.position.x,this.desired.x,9,e),this.camera.position.y=A(this.camera.position.y,this.desired.y,9,e),this.camera.position.z=A(this.camera.position.z,this.desired.z,9,e),this.lookCurrent.x=A(this.lookCurrent.x,this.lookTarget.x,11,e),this.lookCurrent.y=A(this.lookCurrent.y,this.lookTarget.y,11,e),this.lookCurrent.z=A(this.lookCurrent.z,this.lookTarget.z,11,e),this.up.lerp(t.pose.up,Math.min(1,e*5)),this.camera.up.copy(this.up).normalize(),this.shake>.001){const a=this.shake*this.shake;this.tmp.copy(t.pose.right).multiplyScalar((Math.sin(s*61)+Math.sin(s*97)*.6)*a*.9).addScaledVector(t.pose.up,(Math.cos(s*73)+Math.cos(s*113)*.6)*a*.9),this.camera.position.add(this.tmp),this.shake=Math.max(0,this.shake-e*this.shakeDecay)}this.camera.lookAt(this.lookCurrent),this.roll=A(this.roll,t.bank*.42,5,e),this.camera.rotateZ(this.roll),this.fovKick=A(this.fovKick,0,3.2,e);const i=Vt+(hi-Vt)*P(t.boostAmount,0,1);this.fovBase=Math.abs(this.fovBase-i)>.02?A(this.fovBase,i,5,e):i;const o=this.fovBase+this.fovKick;Math.abs(this.camera.fov-o)>.01&&(this.camera.fov=o,this.camera.updateProjectionMatrix())}}function ci(c,t,e){const s=[],i=f=>(s.push(f),f),o=new E,a=[],n=[],r=[],d=i(ut({color:t,base:1837576,rim:2.4,power:1.5,glow:.16,panel:.9}));a.push(d);const l=(f,w,v=16777215)=>{const x=i(j(v,.95));n.push(x);const S=new m(i(new wt(f,12,10)),x);return S.position.z=w,S};switch(c){case"drone":{const f=new m(i(new N(1.5,1.1,.42,6)),d);f.rotation.x=Math.PI/2,o.add(f),o.add(l(.42,-.32,t));for(const x of[1,-1]){const S=i(new L(.14,.9,1.1)),b=new m(S,d);b.position.set(x*1.3,0,.5),b.rotation.z=x*.4,o.add(b)}const w=i(j(t,.4));n.push(w);const v=new m(i(new U(1.7,.06,4,24)),w);v.rotation.x=Math.PI/2,r.push(v),o.add(v);break}case"weaver":{const f=new ye;f.moveTo(0,-2),f.lineTo(1.5,1.3),f.lineTo(.45,1.6),f.lineTo(0,.4),f.lineTo(-.45,1.6),f.lineTo(-1.5,1.3),f.lineTo(0,-2);const w=i(new xe(f,{depth:.34,bevelEnabled:!1})),v=new m(w,d);v.rotation.x=Math.PI/2,v.position.y=.17,o.add(v),o.add(l(.3,-1.2,16777215));const x=i(j(t,.85));n.push(x);const S=new m(i(new L(.12,.12,3.1)),x);S.position.z=-.2,o.add(S);break}case"lancer":{const f=new m(i(new St(.62,5.2,5)),d);f.rotation.x=-Math.PI/2,o.add(f);const w=new m(i(new N(.55,.3,1.6,5)),d);w.rotation.x=Math.PI/2,w.position.z=2.9,o.add(w);for(let v=0;v<3;v++){const x=i(j(t,.75-v*.16));n.push(x);const S=new m(i(new U(.85+v*.16,.075,4,20)),x);S.position.z=.4+v*1,r.push(S),o.add(S)}o.add(l(.34,-2.5,16773328));break}case"sentry":{const f=new m(i(new pt(1.55,1)),d);o.add(f),r.push(f);const w=i(new $({color:t,wireframe:!0,transparent:!0,opacity:.42,toneMapped:!1,blending:I,depthWrite:!1}));n.push(w);const v=new m(i(new tt(2.5,0)),w);r.push(v),o.add(v);const x=new m(i(new N(.3,.42,2.6,10)),d);x.rotation.x=Math.PI/2,x.position.z=-1.5,o.add(x);const S=i(j(16765168,.95));n.push(S);const b=new m(i(new $t(.34,14)),S);b.position.z=-2.82,b.rotation.y=Math.PI,o.add(b);break}}const u=i(new B({uniforms:{uColor:{value:new y(t)},uTime:{value:0},uHit:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          // Billboard: strip rotation from the model-view matrix so the quad
          // always faces the camera regardless of how the hull is oriented.
          vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          // Hold a minimum apparent size. Left to shrink with the hull, a marker
          // on a hostile 300 units out is a couple of pixels, and the only lever
          // left is brightness — which trades invisibility for a bloom blob and
          // destroys the bracket shape that carries the meaning. Past this range
          // the marker stops shrinking; inside it, it tracks the hull normally.
          float grow = max(1.0, -mv.z / 150.0);
          mv.xy += position.xy * grow;
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        precision highp float;
        uniform vec3 uColor;
        uniform float uTime;
        uniform float uHit;
        varying vec2 vUv;
        void main() {
          vec2 q = vUv - 0.5;
          float r = length(q) * 2.0;
          if (r > 1.0) discard;

          /*
           * Four rotating brackets, not a ring.
           *
           * Colour alone could not carry this. Threat owns the red-orange
           * wedge, but two sectors are lit in hot pink and crimson, so against
           * their architecture a red ring is a red shape among red shapes and
           * reviewers kept reporting that they could not tell a hostile from
           * scenery at a glance. Hue was the wrong channel to fight over.
           *
           * Nothing else in this world rotates on its own axis at a constant
           * rate, and no piece of architecture is drawn as a broken bracket. A
           * marker that spins and is cut into four arcs is therefore
           * unmistakable at any size, against any backdrop, in any sector,
           * without spending a colour it does not have to spend.
           */
          float ang = atan(q.y, q.x) + uTime * 0.9;
          float seg = abs(fract(ang / 1.5707963 + 0.5) - 0.5) * 2.0;
          float bracket = smoothstep(0.30, 0.52, seg);

          // The arc the brackets are cut out of.
          float band = smoothstep(0.60, 0.71, r) * smoothstep(0.90, 0.80, r);
          float ring = band * bracket;

          // A dark moat outside the brackets, and the reason this is drawn with
          // normal blending rather than additively. Hostiles cluster around the
          // node, the brightest object in the frame; an additive marker over a
          // bloom source has nothing left to add and dissolves into the glow,
          // so the one layer that must stay readable was the first to go. A
          // band that takes light away separates against any background.
          float moat = smoothstep(0.84, 0.93, r) * smoothstep(1.0, 0.95, r);

          // A slow pulse, so a stationary hostile still moves.
          float pulse = 0.86 + 0.14 * sin(uTime * 3.4);

          /*
           * The brackets are nearly white, not threat-red.
           *
           * Red is the threat identity and the hull keeps it, but a marker has
           * a different job from an identity: it has to be found against
           * whatever happens to be behind it, and two of the six sectors are
           * lit in hot pink and crimson. A red bracket inside a pink shield is
           * camouflage. Near-white over a dark moat reads against every
           * backdrop in the game, and no sector owns it — which is exactly why
           * reticles are neutral in almost everything that ships.
           */
          vec3 markCol = mix(uColor, vec3(1.0), 0.5);

          // Unpremultiplied: the moat contributes alpha but no colour, so it
          // reads as a shadow under the brackets.
          float a = clamp(ring * 0.95 * pulse + moat * 0.55 + uHit * 0.35, 0.0, 1.0);
          // Kept under the bloom threshold on purpose. Pushed past it the brackets
          // stop being brackets and become white blobs: the shape carries the
          // meaning here, and bloom is what destroys shape.
          vec3 col = markCol * (0.95 * ring * pulse) + vec3(1.0) * uHit * 0.45;
          gl_FragColor = vec4(col, a);
        }
      `,transparent:!0,depthWrite:!1})),g=new m(i(new Yt(9,9)),u);return g.renderOrder=5,o.add(g),o.scale.setScalar(e/2.6),{group:o,mats:a,marker:u,glows:n,spin:r,radius:e*1.05,dispose(){for(const f of s)f.dispose();s.length=0}}}const ue={drone:14,weaver:12,lancer:8,sentry:8},Dt=110,Et=70,di=430,ui=1.05,pi=.11,fi=82,mi=4.2,gi=26;class vi{constructor(t,e,s,i){this.route=t,this.particles=e,this.impacts=s,this.hooks=i,this.pools={drone:[],weaver:[],lancer:[],sentry:[]};for(const o of Object.keys(ue)){const a=dt[o];for(let n=0;n<ue[o];n++){const r=ci(o,a.color,a.size);r.group.visible=!1,this.group.add(r.group),this.pools[o].push({kind:o,visual:r,alive:!1,hp:a.hp,lead:0,targetLead:120,offX:0,offY:0,baseX:0,baseY:0,ampX:0,ampY:0,freq:1,phase:0,age:0,fireTimer:0,flash:0,wave:-1,spinRate:1})}}this.boltGeo=new L(.34,.34,7),this.boltMat=new $({color:10485744,transparent:!0,opacity:.95,blending:I,depthWrite:!1,toneMapped:!1}),this.boltMesh=new X(this.boltGeo,this.boltMat,Dt),this.boltMesh.instanceMatrix.setUsage(ft),this.boltMesh.frustumCulled=!1,this.group.add(this.boltMesh),this.plasmaGeo=new wt(.9,10,8),this.plasmaMat=new $({color:16735944,transparent:!0,opacity:.95,blending:I,depthWrite:!1,toneMapped:!1}),this.plasmaMesh=new X(this.plasmaGeo,this.plasmaMat,Et),this.plasmaMesh.instanceMatrix.setUsage(ft),this.plasmaMesh.frustumCulled=!1,this.group.add(this.plasmaMesh);for(let o=0;o<Dt;o++)this.bolts.push({pos:new p,prev:new p,vel:new p,life:0}),this.boltMesh.setMatrixAt(o,this.m.identity().scale(this.hidden));for(let o=0;o<Et;o++)this.plasma.push({pos:new p,prev:new p,vel:new p,life:0}),this.plasmaMesh.setMatrixAt(o,this.m.identity().scale(this.hidden))}group=new E;pools;bolts=[];plasma=[];boltMesh;plasmaMesh;boltGeo;plasmaGeo;boltMat;plasmaMat;node=null;waveSeq=0;waveAge=new Map;fireTimer=0;muzzleFlip=0;shotsFired=0;damageDealt=0;pose=Tt();m=new bt;q=new Q;scale=new p;v=new p;w=new p;seg=new p;toC=new p;muzzlePos=new p;fwd=new p;hidden=new p(0,0,0);axisZ=new p(0,0,1);killPos=new p;setNode(t){this.node=t}spawnWave(t){const e=++this.waveSeq;this.waveAge.set(e,0);let s=0;for(const i of t)for(let o=0;o<i.count;o++){const a=this.pools[i.kind].find(l=>!l.alive);if(!a)continue;const n=dt[i.kind];a.alive=!0,a.hp=n.hp,a.wave=e,a.age=0,a.flash=0,a.fireTimer=.6+Math.random()*1.4,a.phase=Math.random()*Math.PI*2,a.spinRate=.6+Math.random()*1.6;const r=s%5/4-.5,d=Math.floor(s/5);switch(a.baseX=r*58+(Math.random()-.5)*10,a.baseY=4+d*17-8+(Math.random()-.5)*9,i.kind){case"drone":a.targetLead=76+Math.random()*40,a.ampX=12+Math.random()*10,a.ampY=6+Math.random()*6,a.freq=.5+Math.random()*.4;break;case"weaver":a.targetLead=68+Math.random()*34,a.ampX=26+Math.random()*14,a.ampY=12+Math.random()*8,a.freq=1.1+Math.random()*.6;break;case"lancer":a.targetLead=-90,a.ampX=4,a.ampY=3,a.freq=.8;break;case"sentry":a.targetLead=118+Math.random()*40,a.ampX=5,a.ampY=4,a.freq=.3;break}a.lead=240+Math.random()*90+s*7,a.offX=a.baseX,a.offY=a.baseY,a.visual.group.visible=!0,a.visual.group.scale.setScalar(dt[i.kind].size/2.6),s++}return e}aliveInWave(t){let e=0;for(const s of Object.keys(this.pools))for(const i of this.pools[s])i.alive&&i.wave===t&&e++;return e}get aliveCount(){let t=0;for(const e of Object.keys(this.pools))for(const s of this.pools[e])s.alive&&t++;return t}shoot(t,e,s){if(this.fireTimer-=e,!s||this.fireTimer>0)return;this.fireTimer=pi;const i=this.bolts.find(o=>o.life<=0);i&&(this.shotsFired++,t.muzzle(this.muzzleFlip,this.muzzlePos),this.muzzleFlip=(this.muzzleFlip+1)%2,t.forward(this.fwd),i.pos.copy(this.muzzlePos),i.prev.copy(this.muzzlePos),i.vel.copy(this.fwd).multiplyScalar(di+t.speed),i.life=ui,this.particles.jet(this.muzzlePos,this.fwd,11468786,4,30),this.hooks.onShoot(this.muzzlePos))}update(t,e,s){this.updateEnemies(t,e,s),this.updateBolts(t,s),this.updatePlasma(t,s)}updateEnemies(t,e,s){for(const[i,o]of this.waveAge)this.waveAge.set(i,o+t);for(const i of Object.keys(this.pools)){const o=dt[i];for(const a of this.pools[i]){if(!a.alive)continue;if(a.age+=t,a.flash>0){a.flash=Math.max(0,a.flash-t*5);for(const d of a.visual.mats)d.uniforms.uHit.value=a.flash}for(const d of a.visual.mats)d.uniforms.uTime.value=e;if(a.visual.marker.uniforms.uTime.value=e,a.visual.marker.uniforms.uHit.value=a.flash,(this.waveAge.get(a.wave)??0)>gi){this.disengage(a);continue}if(i==="lancer"){if(a.lead-=(o.speed+a.age*26)*t,a.lead<-110){this.disengage(a,!1);continue}a.baseX=A(a.baseX,s.offset.x,1.1,t),a.baseY=A(a.baseY,s.offset.y,1.1,t)}else a.lead=A(a.lead,a.targetLead,1.35,t);const n=e*a.freq+a.phase;a.offX=a.baseX+Math.sin(n)*a.ampX,a.offY=a.baseY+Math.sin(n*.73+1.1)*a.ampY;const r=P(s.distance+a.lead,0,this.route.length);this.route.poseAt(r,this.pose),a.visual.group.position.copy(this.pose.position).addScaledVector(this.pose.right,a.offX).addScaledVector(this.pose.up,a.offY),i==="sentry"||i==="lancer"?(a.visual.group.up.copy(this.pose.up),a.visual.group.lookAt(s.object.position)):(this.v.copy(this.pose.position).addScaledVector(this.pose.tangent,-60),a.visual.group.up.copy(this.pose.up),a.visual.group.lookAt(this.v));for(const d of a.visual.spin)d.rotation.z+=t*a.spinRate*1.6,d.rotation.y+=t*a.spinRate*.7;o.fireRate>0&&a.lead>40&&(a.fireTimer-=t,a.fireTimer<=0&&(a.fireTimer=o.fireRate*(.75+Math.random()*.5),this.firePlasma(a,s)))}}}firePlasma(t,e){const s=this.plasma.find(o=>o.life<=0);if(!s)return;const i=t.visual.group.position;s.pos.copy(i),s.prev.copy(i),this.v.subVectors(e.object.position,i).normalize(),s.vel.copy(this.v).multiplyScalar(fi),s.life=mi,this.particles.jet(i,this.v,16743124,5,18)}updateBolts(t,e){for(let s=0;s<Dt;s++){const i=this.bolts[s];if(i.life<=0){this.boltMesh.setMatrixAt(s,this.m.identity().scale(this.hidden));continue}if(i.life-=t,i.prev.copy(i.pos),i.pos.addScaledVector(i.vel,t),i.life<=0){this.boltMesh.setMatrixAt(s,this.m.identity().scale(this.hidden));continue}let o=!1;for(const a of Object.keys(this.pools)){if(o)break;for(const n of this.pools[a]){if(!n.alive)continue;const r=n.visual.radius+2.6;if(this.segmentHitsSphere(i.prev,i.pos,n.visual.group.position,r)){this.hitEnemy(n,i.pos,1),o=!0;break}}}if(!o&&this.node){const a=this.node.radius+2.6;if(this.segmentHitsSphere(i.prev,i.pos,this.node.position,a)){this.v.subVectors(i.pos,this.node.position).normalize().multiplyScalar(this.node.radius),this.w.copy(this.node.position).add(this.v);const n=this.node.hit(1,this.w);n&&(this.damageDealt+=1),this.particles.burst(this.w,{count:n?12:8,color:n?16777215:9427199,color2:n?16761994:6003967,speed:34,life:.4,size:2.1,drag:4}),this.impacts.flash(this.w,n?7:5,n?16773320:10475263,.16),o=!0}}if(o){i.life=0,this.boltMesh.setMatrixAt(s,this.m.identity().scale(this.hidden));continue}this.v.copy(i.vel).normalize(),this.q.setFromUnitVectors(this.axisZ,this.v),this.scale.set(1,1,1+e.boostAmount*.6),this.m.compose(i.pos,this.q,this.scale),this.boltMesh.setMatrixAt(s,this.m)}this.boltMesh.instanceMatrix.needsUpdate=!0}updatePlasma(t,e){for(let i=0;i<Et;i++){const o=this.plasma[i];if(o.life<=0){this.plasmaMesh.setMatrixAt(i,this.m.identity().scale(this.hidden));continue}if(o.life-=t,o.prev.copy(o.pos),o.pos.addScaledVector(o.vel,t),o.life<=0){this.plasmaMesh.setMatrixAt(i,this.m.identity().scale(this.hidden));continue}if(this.segmentHitsSphere(o.prev,o.pos,e.object.position,4)){o.life=0,this.plasmaMesh.setMatrixAt(i,this.m.identity().scale(this.hidden)),e.damage(.2)&&(this.particles.burst(o.pos,{count:26,color:16735944,color2:16777215,speed:40,life:.5,size:2.6,drag:3.4}),this.impacts.explosion(o.pos,1.5,16727425,16777215),this.hooks.onPlayerHit(o.pos));continue}const a=1+Math.sin(o.life*22)*.16;this.scale.set(a,a,a),this.m.compose(o.pos,this.q.identity(),this.scale),this.plasmaMesh.setMatrixAt(i,this.m)}this.plasmaMesh.instanceMatrix.needsUpdate=!0}hitEnemy(t,e,s){this.damageDealt+=s,t.hp-=s,t.flash=1;for(const a of t.visual.mats)a.uniforms.uHit.value=1;if(t.hp>0){this.particles.burst(e,{count:9,color:16777215,color2:dt[t.kind].color,speed:26,life:.3,size:1.7,drag:5}),this.impacts.flash(e,4.2,16777215,.12),this.hooks.onEnemyHit(e,!1);return}const i=dt[t.kind],o=this.killPos.copy(t.visual.group.position);this.particles.burst(o,{count:46,color:16777215,color2:i.color,speed:62,life:.72,size:3.1,drag:2.1}),this.particles.burst(o,{count:22,color:i.color,color2:3679802,speed:30,life:1.5,size:1.5,drag:.7,gravity:5}),this.impacts.explosion(o,i.size*.85,i.color,16777215),t.alive=!1,t.visual.group.visible=!1,this.hooks.onEnemyHit(o,!0),this.hooks.onKill(t.kind,o,i.xp)}disengage(t,e=!0){e&&(this.impacts.flash(t.visual.group.position,6,10475263,.2),this.particles.burst(t.visual.group.position,{count:14,color:10475263,speed:30,life:.35,size:2,drag:5})),t.alive=!1,t.visual.group.visible=!1}segmentHitsSphere(t,e,s,i){this.seg.subVectors(e,t);const o=this.seg.lengthSq();if(this.toC.subVectors(s,t),o<1e-8)return this.toC.lengthSq()<=i*i;const a=P(this.toC.dot(this.seg)/o,0,1);return this.w.copy(t).addScaledVector(this.seg,a),this.w.distanceToSquared(s)<=i*i}standDown(){for(const t of Object.keys(this.pools))for(const e of this.pools[t])e.alive&&this.disengage(e);for(const t of this.plasma)t.life=0}clear(){for(const t of Object.keys(this.pools))for(const e of this.pools[t])e.alive=!1,e.visual.group.visible=!1;for(let t=0;t<Dt;t++)this.bolts[t].life=0,this.boltMesh.setMatrixAt(t,this.m.identity().scale(this.hidden));for(let t=0;t<Et;t++)this.plasma[t].life=0,this.plasmaMesh.setMatrixAt(t,this.m.identity().scale(this.hidden));this.boltMesh.instanceMatrix.needsUpdate=!0,this.plasmaMesh.instanceMatrix.needsUpdate=!0,this.waveAge.clear()}dispose(){for(const t of Object.keys(this.pools))for(const e of this.pools[t])e.visual.dispose();this.boltGeo.dispose(),this.plasmaGeo.dispose(),this.boltMat.dispose(),this.plasmaMat.dispose(),this.boltMesh.dispose(),this.plasmaMesh.dispose()}}const bi=24,wi=7;class yi{constructor(t,e,s){this.particles=t,this.impacts=e,this.onCollect=s,this.geo=new pt(2.1,0),this.coreGeo=new pt(.95,0),this.haloGeo=new Kt(3.1,3.7,28);for(let i=0;i<bi;i++){const o=j(16777215,.95),a=j(5104065,.6),n=new m(this.geo,o),r=new m(this.coreGeo,j(16777215,1));n.add(r);const d=new m(this.haloGeo,a);n.visible=!1,d.visible=!1,this.group.add(n,d),this.pool.push({active:!1,sector:"origin",key:"",age:0,mesh:n,halo:d,haloMat:a,coreMat:o,vel:new p,spin:0})}}group=new E;pool=[];geo;coreGeo;haloGeo;v=new p;get activeCount(){return this.pool.reduce((t,e)=>t+(e.active?1:0),0)}spawn(t,e,s,i,o){const a=this.pool.find(n=>!n.active)??this.pool[0];a.active=!0,a.sector=e,a.key=s,a.age=0,a.spin=Math.random()*Math.PI*2,a.mesh.visible=!0,a.halo.visible=!0,a.mesh.position.copy(t),a.mesh.scale.setScalar(.01),a.coreMat.color.set(i),a.haloMat.color.set(i),a.vel.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(22+Math.random()*14),o&&a.vel.addScaledVector(o,.25),this.impacts.flash(t,5,i,.18)}update(t,e,s,i){for(const o of this.pool){if(!o.active)continue;o.age+=t;const a=Math.min(1,o.age*5),n=1+Math.sin(e*4+o.spin)*.09;o.mesh.scale.setScalar(a*n),this.v.subVectors(s.object.position,o.mesh.position);const r=this.v.length();this.v.normalize();const d=60+o.age*190+Math.max(0,220-r);o.vel.addScaledVector(this.v,d*t),o.vel.multiplyScalar(Math.exp(-2.4*t)),o.mesh.position.addScaledVector(o.vel,t),o.mesh.rotation.y=e*2.4+o.spin,o.mesh.rotation.x=e*1.5,o.halo.position.copy(o.mesh.position),o.halo.quaternion.copy(i.quaternion),o.halo.scale.setScalar(a*(1+Math.sin(e*3.1+o.spin)*.16)),o.haloMat.opacity=.32+Math.sin(e*5+o.spin)*.14,Math.random()<t*26&&this.particles.burst(o.mesh.position,{count:1,color:o.coreMat.color.getHex(),speed:5,life:.5,size:1.5,drag:2}),r<wi&&(o.active=!1,o.mesh.visible=!1,o.halo.visible=!1,this.particles.burst(o.mesh.position,{count:18,color:16777215,color2:o.coreMat.color.getHex(),speed:30,life:.42,size:2.2,drag:4}),this.impacts.flash(o.mesh.position,8,o.coreMat.color.getHex(),.2),this.onCollect(o.sector,o.key,o.mesh.position))}}clear(){for(const t of this.pool)t.active=!1,t.mesh.visible=!1,t.halo.visible=!1}dispose(){this.geo.dispose(),this.coreGeo.dispose(),this.haloGeo.dispose();for(const t of this.pool){t.coreMat.dispose(),t.haloMat.dispose();for(const e of t.mesh.children)e.material.dispose()}}}const xi=82;class Mi{constructor(t,e,s,i,o){this.route=t,this.combat=e,this.pickups=s,this.sectorObjs=i,this.state=o,this.mission=Rt[0];for(const a of T)this.dropped.set(a.id,this.state.shardsIn(a.id).length)}phase="idle";targetIndex=0;objectiveTitle="";objectiveDetail="";hostiles=0;mission;waveIndex=0;waveId=-1;dropped=new Map;nodeArmed=!1;dossierOpen=!1;parked=!1;tmp=new p;stall=0;assistFire=!1;assistSkip=!1;lastDamage=0;get sector(){return this.sectorObjs[this.targetIndex]}get def(){return T[this.targetIndex]}barrierFor(t){return t>=this.sectorObjs.length?this.route.length:Math.max(0,this.sectorObjs[t].distance-xi)}owed(t){const e=T.find(s=>s.id===t);return Math.max(0,e.shards-(this.dropped.get(t)??0))}resetStall(){this.stall=0,this.assistSkip=!1,M.emit("assist:skip",{on:!1})}updateAssist(t){if(!(this.phase==="engage"||this.phase==="node")){this.stall!==0&&this.resetStall();return}if(this.combat.damageDealt>this.lastDamage){this.lastDamage=this.combat.damageDealt,this.stall>0&&this.resetStall();return}this.stall+=t,this.stall>6&&this.stall-t<=6&&M.emit("assist:hint",{text:this.combat.shotsFired===0?"Hold click or press Space to fire":"Keep firing — line the target up ahead of you"}),!this.assistFire&&this.stall>14&&this.combat.shotsFired===0&&(this.assistFire=!0,M.emit("assist:autofire",void 0)),!this.assistSkip&&this.stall>26&&(this.assistSkip=!0,M.emit("assist:skip",{on:!0}))}get autoFire(){return this.assistFire}skipToDossier(t){if(this.phase==="dossier"||this.phase==="complete")return;const e=this.sector,s=!e.decrypted;s&&e.forceDecrypt(),this.resetStall(),this.openDossier(t,s)}beginSector(t,e,s){this.targetIndex=t,this.mission=Rt[t],this.waveId=-1,this.nodeArmed=!1,this.dossierOpen=!1,this.parked=!1,this.combat.setNode(null);const i=this.sectorObjs[t].decrypted;this.waveIndex=i?this.mission.waves.length:0,s!==void 0&&e.reset(this.route,s),e.cruise=i?ni:Mt,e.hold=!1,e.barrier=this.barrierFor(t),this.enterTravel()}start(t){for(let s=0;s<this.sectorObjs.length;s++){const i=T[s];this.state.shardsIn(i.id).length>=i.shards?this.sectorObjs[s].markDecrypted():this.sectorObjs[s].disarm()}let e=T.findIndex(s=>this.state.shardsIn(s.id).length<s.shards);e<0&&(e=0),this.beginSector(e,t,e===0?0:Math.max(0,this.sectorObjs[e-1].distance+40))}replay(t){this.combat.clear(),this.pickups.clear(),this.beginSector(0,t,0)}reset(t){for(const e of this.sectorObjs)e.disarm();for(const e of T)this.dropped.set(e.id,0);this.combat.clear(),this.pickups.clear(),this.beginSector(0,t,0)}enterTravel(){this.phase="travel";const t=this.def;this.objectiveTitle=`Reach ${t.name}`,this.objectiveDetail=this.sector.decrypted?"Already decrypted — closing fast for another read":this.mission.brief,this.state.visit(t.id),M.emit("sector:enter",{id:t.id}),M.emit("mission:card",{code:t.code,name:t.name,subtitle:t.subtitle,brief:this.objectiveDetail,index:this.targetIndex,total:T.length,color:t.color})}spawnNextWave(){const t=this.mission.waves[this.waveIndex];this.waveId=this.combat.spawnWave(t.units),this.phase="engage",this.objectiveTitle=t.label;const e=t.units.reduce((s,i)=>s+i.count,0);this.hostiles=e,this.objectiveDetail=`${e} hostile${e===1?"":"s"} inbound`,M.emit("wave:spawn",{index:this.waveIndex,count:e}),this.waveIndex++}armNode(){const t=this.sector;t.arm(this.mission.nodeHp),this.combat.setNode({position:t.position,radius:t.radius,hit:(e,s)=>t.hit(e,s)}),this.nodeArmed=!0,this.phase="node",this.objectiveTitle=`Break ${this.mission.nodeName}`,this.objectiveDetail="Collapse the shield, then kill the core",M.emit("node:armed",{id:this.def.id,name:this.mission.nodeName})}openDossier(t,e){const s=this.def;this.dossierOpen=!0,this.phase="dossier",t.hold=!0,this.combat.setNode(null),this.combat.standDown();const i=this.owed(s.id),o=this.dropped.get(s.id)??0;for(let a=0;a<i;a++)this.tmp.copy(this.sector.position).add(new p((Math.random()-.5)*30,(Math.random()-.5)*24,(Math.random()-.5)*20)),this.pickups.spawn(this.tmp,s.id,`${s.id}-${o+a}`,s.color);this.dropped.set(s.id,o+i),this.objectiveTitle=e?"Field note recovered":`${s.name} archive`,this.objectiveDetail=e?"Read it, then continue when you are ready":"Already decrypted — re-read it, then continue",M.emit("sector:decrypted",{id:s.id,broken:e})}advance(t){if(this.phase==="dossier"){if(this.dossierOpen=!1,t.hold=!1,this.targetIndex>=T.length-1){this.finish(t);return}this.beginSector(this.targetIndex+1,t)}}finish(t){this.phase="complete",this.parked=!1,this.objectiveTitle="Transmission complete",this.objectiveDetail="Uplink established",t.barrier=this.route.length,M.emit("complete",void 0)}jumpTo(t,e){const s=Math.max(0,Math.min(T.length-1,t));this.combat.clear(),this.beginSector(s,e,Math.max(0,this.sectorObjs[s].distance-Rt[s].lead-60))}reportKill(t){const e=this.def;if(this.owed(e.id)<=1)return;const i=this.dropped.get(e.id)??0;this.pickups.spawn(t,e.id,`${e.id}-${i}`,e.color),this.dropped.set(e.id,i+1)}update(t,e){if(this.phase==="idle"||this.phase==="dossier")return;if(this.updateAssist(t),this.phase==="complete"){e.barrier=this.route.length,!this.parked&&e.distance>=this.route.length-2&&(this.parked=!0,M.emit("run:parked",void 0));return}const s=this.sector,i=this.barrierFor(this.targetIndex);e.barrier=i;const o=s.distance-this.mission.lead,a=(e.distance-o)/this.mission.lead;if((this.phase==="travel"||this.phase==="engage")&&this.waveIndex<this.mission.waves.length&&a>=this.mission.waves[this.waveIndex].at&&this.spawnNextWave(),this.phase==="engage")if(this.hostiles=this.waveId>=0?this.combat.aliveInWave(this.waveId):0,this.hostiles===0){this.phase="travel",M.emit("wave:clear",{index:this.waveIndex-1});const n=this.def;this.objectiveTitle=`Reach ${n.name}`,this.objectiveDetail=this.waveIndex<this.mission.waves.length?"More resistance ahead":`${this.mission.nodeName} is dead ahead`}else{const n=this.mission.waves[Math.max(0,this.waveIndex-1)];this.objectiveTitle=n.label,this.objectiveDetail=`${this.hostiles} hostile${this.hostiles===1?"":"s"} remaining`}if(!this.nodeArmed&&!s.decrypted&&e.distance>=i-2.5&&this.armNode(),this.phase==="node")if(s.decrypted)this.openDossier(e,!0);else{this.objectiveTitle=s.shielded?`Collapse the ${this.mission.nodeName} shield`:"Destroy the exposed core";const n=this.combat.aliveCount;this.objectiveDetail=n>0?`${n} hostile${n===1?"":"s"} still shooting`:s.shielded?"Keep firing — the shield is holding":"Core exposed — finish it"}s.decrypted&&!this.dossierOpen&&e.distance>=i-2.5&&this.openDossier(e,!1)}progress(t){return Math.max(0,Math.min(1,t.distance/this.route.length))}get activeNode(){return this.phase==="node"?this.sector:null}get currentSectorId(){return this.def.id}}const Si=5e3,ki=`
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aLife;

  uniform float uPixelRatio;
  uniform float uScale;

  varying vec3 vColor;
  varying float vLife;

  void main() {
    vColor = aColor;
    vLife = aLife;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    // Shrink as the particle dies, and scale with perspective.
    float s = aSize * uScale * (0.25 + 0.75 * aLife);
    gl_PointSize = s * uPixelRatio * (300.0 / max(-mv.z, 1.0));
    gl_Position = projectionMatrix * mv;
  }
`,Ti=`
  precision highp float;
  varying vec3 vColor;
  varying float vLife;

  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    // Hot core plus a wide soft halo: the core is what bloom latches onto.
    float core = smoothstep(0.5, 0.02, r);
    float halo = smoothstep(0.5, 0.2, r);
    float a = vLife * vLife;
    gl_FragColor = vec4(vColor * (core * 1.8 + halo * 0.9), a * core);
  }
`;class _i{constructor(t,e=Si){this.budget=e;const s=this.budget;this.pos=new Float32Array(s*3),this.col=new Float32Array(s*3),this.size=new Float32Array(s),this.lifeAttr=new Float32Array(s),this.vel=new Float32Array(s*3),this.age=new Float32Array(s),this.ttl=new Float32Array(s),this.drag=new Float32Array(s),this.grav=new Float32Array(s),this.geo=new vt,this.geo.setAttribute("position",new H(this.pos,3)),this.geo.setAttribute("aColor",new H(this.col,3)),this.geo.setAttribute("aSize",new H(this.size,1)),this.geo.setAttribute("aLife",new H(this.lifeAttr,1)),this.geo.setDrawRange(0,0),this.mat=new B({uniforms:{uPixelRatio:{value:t},uScale:{value:1}},vertexShader:ki,fragmentShader:Ti,transparent:!0,depthWrite:!1,blending:I}),this.object=new be(this.geo,this.mat),this.object.frustumCulled=!1}object;geo;mat;pos;col;size;lifeAttr;vel;age;ttl;drag;grav;cursor=0;live=0;cA=new y;cB=new y;tmp=new p;get count(){return this.live}burst(t,e){this.cA.set(e.color),this.cB.set(e.color2??e.color);const s=e.focus??0,i=e.dir,o=Math.min(e.count,this.budget);for(let a=0;a<o;a++){const n=this.cursor;this.cursor=(this.cursor+1)%this.budget;const r=n*3;this.pos[r+0]=t.x,this.pos[r+1]=t.y,this.pos[r+2]=t.z;const d=Math.random()*2-1,l=Math.random()*Math.PI*2,u=Math.sqrt(Math.max(0,1-d*d));this.tmp.set(u*Math.cos(l),u*Math.sin(l),d),i&&s>0&&this.tmp.lerp(i,s).normalize();const g=Math.random(),f=e.speed*(.25+g*g*.75);this.vel[r+0]=this.tmp.x*f+(e.inherit?.x??0),this.vel[r+1]=this.tmp.y*f+(e.inherit?.y??0),this.vel[r+2]=this.tmp.z*f+(e.inherit?.z??0);const w=Math.random();this.col[r+0]=this.cA.r+(this.cB.r-this.cA.r)*w,this.col[r+1]=this.cA.g+(this.cB.g-this.cA.g)*w,this.col[r+2]=this.cA.b+(this.cB.b-this.cA.b)*w,this.size[n]=e.size*(.55+Math.random()*.9),this.ttl[n]=e.life*(.6+Math.random()*.7),this.age[n]=0,this.lifeAttr[n]=1,this.drag[n]=e.drag??1.2,this.grav[n]=e.gravity??0}this.live=Math.min(this.budget,this.live+o)}jet(t,e,s,i=6,o=26){this.burst(t,{count:i,color:s,speed:o,life:.28,size:2.2,dir:e,focus:.86,drag:5})}update(t){if(this.live===0){this.geo.setDrawRange(0,0);return}let e=0,s=0;for(let o=0;o<this.budget;o++){if(this.lifeAttr[o]<=0)continue;this.age[o]+=t;const a=this.age[o]/this.ttl[o];if(a>=1){this.lifeAttr[o]=0;continue}const n=o*3,r=Math.exp(-this.drag[o]*t);this.vel[n+0]*=r,this.vel[n+1]=this.vel[n+1]*r-this.grav[o]*t,this.vel[n+2]*=r,this.pos[n+0]+=this.vel[n+0]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t,this.lifeAttr[o]=1-a*a,s++,e=o}this.live=s;const i=s>0?e+1:0;this.geo.setDrawRange(0,i),i>0&&(this.geo.getAttribute("position").needsUpdate=!0,this.geo.getAttribute("aColor").needsUpdate=!0,this.geo.getAttribute("aSize").needsUpdate=!0,this.geo.getAttribute("aLife").needsUpdate=!0)}setPixelRatio(t){this.mat.uniforms.uPixelRatio.value=t}setScale(t){this.mat.uniforms.uScale.value=t}clear(){this.lifeAttr.fill(0),this.live=0,this.geo.setDrawRange(0,0)}dispose(){this.geo.dispose(),this.mat.dispose()}}const at=24,nt=24,pe=c=>Array.from({length:c},()=>({active:!1,age:0,ttl:1,radius:1,origin:new p,quat:new Q,color:new y,width:1}));class Ai{object=new E;ringMesh;flashMesh;ringGeo;flashGeo;ringMat;flashMat;rings=pe(at);flashes=pe(nt);m=new bt;s=new p;q=new Q;hidden=new p(0,0,0);constructor(){this.ringGeo=new Kt(.86,1,64),this.ringMat=new $({transparent:!0,opacity:1,side:Ot,blending:I,depthWrite:!1,toneMapped:!1,vertexColors:!1}),this.ringMesh=new X(this.ringGeo,this.ringMat,at),this.ringMesh.instanceMatrix.setUsage(ft),this.ringMesh.frustumCulled=!1,this.ringMesh.count=at,this.flashGeo=new Yt(1,1),this.flashMat=new B({uniforms:{},vertexShader:`
        attribute vec3 aTint;
        varying vec2 vUv;
        varying vec3 vTint;
        void main() {
          vUv = uv;
          vTint = aTint;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        varying vec2 vUv;
        varying vec3 vTint;
        void main() {
          float r = length(vUv - 0.5) * 2.0;
          if (r > 1.0) discard;
          float core = pow(1.0 - r, 2.4);
          gl_FragColor = vec4(vTint * (core * 2.6 + (1.0 - r) * 0.5), core);
        }
      `,transparent:!0,depthWrite:!1,blending:I}),this.flashMesh=new X(this.flashGeo,this.flashMat,nt),this.flashMesh.instanceMatrix.setUsage(ft),this.flashMesh.frustumCulled=!1,this.flashMesh.count=nt;const t=new Float32Array(at*3);this.ringMesh.instanceColor=new ie(t,3);const e=new Float32Array(nt*3);this.flashGeo.setAttribute("aTint",new ie(e,3));for(let s=0;s<at;s++)this.ringMesh.setMatrixAt(s,this.m.identity().scale(this.hidden));for(let s=0;s<nt;s++)this.flashMesh.setMatrixAt(s,this.m.identity().scale(this.hidden));this.object.add(this.ringMesh,this.flashMesh)}take(t){for(const s of t)if(!s.active)return s;let e=t[0];for(const s of t)s.age/s.ttl>e.age/e.ttl&&(e=s);return e}ring(t,e,s,i=.55,o){const a=this.take(this.rings);a&&(a.active=!0,a.age=0,a.ttl=i,a.radius=e,a.origin.copy(t),a.color.set(s),a.width=1,o?a.quat.setFromUnitVectors(new p(0,0,1),o.clone().normalize()):a.quat.identity())}flash(t,e,s,i=.24){const o=this.take(this.flashes);o&&(o.active=!0,o.age=0,o.ttl=i,o.radius=e,o.origin.copy(t),o.color.set(s))}explosion(t,e,s,i=16777215){this.flash(t,e*3.4,s,.26),this.flash(t,e*1.5,i,.16),this.ring(t,e*5.5,s,.52),this.ring(t,e*3.2,i,.36)}update(t,e){const s=this.ringMesh.instanceColor;for(let o=0;o<at;o++){const a=this.rings[o];if(!a.active)continue;a.age+=t;const n=a.age/a.ttl;if(n>=1){a.active=!1,this.m.identity().scale(this.hidden),this.ringMesh.setMatrixAt(o,this.m);continue}const r=1-Math.pow(1-n,3),d=a.radius*(.12+r*.88),l=Math.pow(1-n,2.2)*2.2;this.s.set(d,d,d),this.m.compose(a.origin,a.quat,this.s),this.ringMesh.setMatrixAt(o,this.m),s.setXYZ(o,a.color.r*l,a.color.g*l,a.color.b*l)}this.ringMesh.instanceMatrix.needsUpdate=!0,s.needsUpdate=!0;const i=this.flashGeo.getAttribute("aTint");e.getWorldQuaternion(this.q);for(let o=0;o<nt;o++){const a=this.flashes[o];if(!a.active)continue;a.age+=t;const n=a.age/a.ttl;if(n>=1){a.active=!1,this.m.identity().scale(this.hidden),this.flashMesh.setMatrixAt(o,this.m);continue}const r=n<.2?n/.2:1,d=a.radius*(.4+r*.6)*(1+n*.5),l=Math.pow(1-n,1.6)*1.8;this.s.set(d,d,d),this.m.compose(a.origin,this.q,this.s),this.flashMesh.setMatrixAt(o,this.m),i.setXYZ(o,a.color.r*l,a.color.g*l,a.color.b*l)}this.flashMesh.instanceMatrix.needsUpdate=!0,i.needsUpdate=!0}clear(){for(const t of this.rings)t.active=!1;for(const t of this.flashes)t.active=!1;for(let t=0;t<at;t++)this.ringMesh.setMatrixAt(t,this.m.identity().scale(this.hidden));for(let t=0;t<nt;t++)this.flashMesh.setMatrixAt(t,this.m.identity().scale(this.hidden));this.ringMesh.instanceMatrix.needsUpdate=!0,this.flashMesh.instanceMatrix.needsUpdate=!0}dispose(){this.ringGeo.dispose(),this.flashGeo.dispose(),this.ringMat.dispose(),this.flashMat.dispose(),this.ringMesh.dispose(),this.flashMesh.dispose()}}const Lt=140,J=260,Ci=`
  attribute vec4 aSeed;
  attribute float aEnd;
  uniform float uPhase;
  uniform float uLen;
  uniform float uAmount;
  varying float vFade;
  varying float vEnd;

  void main() {
    float z = -${J.toFixed(1)} + mod(aSeed.z * ${J.toFixed(1)} + uPhase, ${J.toFixed(1)});
    // Tail trails further from the lens than the head; length grows with speed.
    z -= (1.0 - aEnd) * uLen * aSeed.w;
    vec3 p = vec3(cos(aSeed.x) * aSeed.y, sin(aSeed.x) * aSeed.y * 0.7, z);
    // Fade in out of the distance and out before a line can touch the lens.
    float head = -${J.toFixed(1)} + mod(aSeed.z * ${J.toFixed(1)} + uPhase, ${J.toFixed(1)});
    vFade = smoothstep(-${J.toFixed(1)}, -${(J*.55).toFixed(1)}, head) * (1.0 - smoothstep(-14.0, -2.0, head)) * uAmount;
    vEnd = aEnd;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,Pi=`
  precision highp float;
  uniform vec3 uColor;
  varying float vFade;
  varying float vEnd;
  void main() {
    // Bright at the head, gone at the tail.
    gl_FragColor = vec4(uColor * vFade * vEnd * vEnd, 1.0);
  }
`;class Di{object;mat;geo;phase=0;amount=0;constructor(){const t=new Float32Array(Lt*2*4),e=new Float32Array(Lt*2),s=new Float32Array(Lt*2*3);for(let i=0;i<Lt;i++){const o=Math.random()*Math.PI*2,a=14+Math.pow(Math.random(),.7)*34,n=Math.random(),r=.5+Math.random()*.8;for(let d=0;d<2;d++){const l=(i*2+d)*4;t[l]=o,t[l+1]=a,t[l+2]=n,t[l+3]=r,e[i*2+d]=d}}this.geo=new vt,this.geo.setAttribute("position",new H(s,3)),this.geo.setAttribute("aSeed",new H(t,4)),this.geo.setAttribute("aEnd",new H(e,1)),this.mat=new B({uniforms:{uPhase:{value:0},uLen:{value:20},uAmount:{value:0},uColor:{value:new y(12580607)}},vertexShader:Ci,fragmentShader:Pi,transparent:!0,depthWrite:!1,depthTest:!1,blending:I}),this.object=new ve(this.geo,this.mat),this.object.frustumCulled=!1,this.object.renderOrder=5,this.object.visible=!1}update(t,e,s,i,o){const a=Math.min(1.4,s*1.05+Math.max(0,(e-96)/60)*.25+i*1.4);if(this.amount+=(a-this.amount)*Math.min(1,t*6),this.object.visible=this.amount>.01,!this.object.visible)return;this.phase+=t*(e*2.4+i*900);const n=this.mat.uniforms;n.uPhase.value=this.phase%(J*100),n.uLen.value=10+s*38+i*90,n.uAmount.value=this.amount*.55,n.uColor.value.setRGB(.75,.95,1).lerp(o,.35)}dispose(){this.geo.dispose(),this.mat.dispose()}}class Ei{constructor(t,e,s){this.state=e,this.objChip=h("span",{class:"obj__chip",text:"SEC-01"}),this.objTitle=h("div",{class:"obj__title"}),this.objDetail=h("div",{class:"obj__detail"}),this.objective=h("div",{class:"obj",role:"status","aria-live":"polite"},[h("div",{class:"obj__head"},[h("span",{class:"obj__label",text:"Objective"}),this.objChip]),this.objTitle,this.objDetail]),this.bossName=h("span",{class:"boss__name"}),this.bossPhase=h("span",{class:"boss__phase"}),this.bossShield=h("i"),this.bossCore=h("i"),this.boss=h("div",{class:"boss","aria-hidden":"true"},[h("div",{class:"boss__head"},[this.bossName,this.bossPhase]),h("div",{class:"boss__bars"},[h("div",{class:"boss__bar boss__bar--shield"},[this.bossShield]),h("div",{class:"boss__bar boss__bar--core"},[this.bossCore])])]),this.spineFill=h("i");const i=T.map(a=>{const n=h("button",{class:"spine__dot",type:"button","data-sector":a.id,"aria-label":`${a.code} ${a.name}`,title:`${a.code} — ${a.name}`},[h("span",{class:"spine__pip"}),h("span",{class:"spine__name",text:a.name})]);return this.spineDots.push(n),n});this.spine=h("nav",{class:"spine","aria-label":"Route progress"},[h("div",{class:"spine__track"},[this.spineFill]),...i]),this.rankName=h("span",{class:"rank__name",text:e.rank}),this.rankXp=h("span",{class:"rank__xp",text:`${e.xp} XP`}),this.rankBar=h("i"),this.shardCount=h("b",{text:`${e.collected}/${e.totalShards}`}),this.hullBar=h("i"),this.hullWrap=h("div",{class:"hull"},[h("span",{class:"hull__label",text:"Hull"}),h("div",{class:"hull__bar"},[this.hullBar])]),this.speedNum=h("b",{text:"0"}),this.speedUnit=h("span",{text:"m/s"}),this.boostPip=h("span",{class:"flight__boost",text:"BOOST"}),this.reticle=h("div",{class:"reticle","aria-hidden":"true"},[h("span",{class:"reticle__ring"}),h("span",{class:"reticle__dot"}),h("span",{class:"reticle__tick reticle__tick--l"}),h("span",{class:"reticle__tick reticle__tick--r"}),h("span",{class:"reticle__hit"},[h("i"),h("i"),h("i"),h("i")])]),this.chainNum=h("b",{text:"x2"}),this.chainEl=h("div",{class:"chain","aria-hidden":"true"},[this.chainNum,h("span",{text:"chain"})]);const o=h("div",{class:"floaters","aria-hidden":"true"});for(let a=0;a<12;a++){const n=h("span",{class:"floater"});this.floaters.push(n),o.append(n)}this.assist=h("div",{class:"assist",role:"status"},[h("span",{class:"assist__text"})]),this.assistText=this.assist.querySelector(".assist__text"),this.skipBtn=h("button",{class:"btn btn--sm assist__skip",type:"button",text:"Skip to field note"}),this.assist.append(this.skipBtn),this.hint=h("div",{class:"hint"},s?[h("span",{text:"Drag to fly"}),h("span",{text:"Guns are automatic"}),h("span",{text:"BOOST to accelerate"})]:[h("span",{html:"<kbd>Mouse</kbd> or <kbd>WASD</kbd> to fly"}),h("span",{html:"<kbd>Click</kbd> / <kbd>Space</kbd> to fire"}),h("span",{html:"<kbd>Shift</kbd> boost"}),h("span",{html:"<kbd>H</kbd> help"})]),this.root=h("div",{class:"hud"},[o,this.reticle,this.chainEl,h("div",{class:"hud__top"},[this.objective,this.boss,this.assist]),this.spine,h("div",{class:"hud__bottom"},[h("div",{class:"stats"},[h("div",{class:"rank"},[this.rankName,this.rankXp]),h("div",{class:"rank__track"},[this.rankBar]),h("div",{class:"shards"},[h("span",{class:"shards__icon",html:z.shard}),this.shardCount,h("span",{class:"shards__label",text:"data shards"})])]),h("div",{class:"flight"},[this.hullWrap,h("div",{class:"flight__speed"},[this.speedNum,this.speedUnit,this.boostPip])]),this.hint])]),this.skipBtn.hidden=!0,t.append(this.root),M.on("xp:change",()=>this.syncStats()),M.on("shard:collect",()=>{this.syncStats(),this.pop(this.shardCount)}),this.syncStats()}root;objTitle;objDetail;objChip;objective;boss;bossName;bossShield;bossCore;bossPhase;spine;spineFill;spineDots=[];rankName;rankXp;rankBar;shardCount;hullBar;hullWrap;speedNum;speedUnit;boostPip;reticle;hint;chainEl;chainNum;chainTimer=0;floaters=[];floaterCursor=0;assist;assistText;skipBtn;lastTitle="";lastDetail="";lastPhase="";lowHullSince=0;hitMarker(t){this.reticle.classList.remove("hit","kill"),this.reticle.offsetWidth,this.reticle.classList.add(t?"kill":"hit")}setChain(t){if(window.clearTimeout(this.chainTimer),t<2){this.chainEl.classList.remove("on");return}this.chainNum.textContent=`x${t}`,this.chainEl.classList.toggle("hot",t>=5),this.chainEl.classList.add("on"),this.pop(this.chainEl),this.chainTimer=window.setTimeout(()=>this.chainEl.classList.remove("on"),2200)}floater(t,e,s,i="xp"){const o=this.floaters[this.floaterCursor];this.floaterCursor=(this.floaterCursor+1)%this.floaters.length,o.textContent=s,o.className=`floater floater--${i}`,o.style.left=`${(t+1)/2*100}%`,o.style.top=`${(1-e)/2*100}%`,o.offsetWidth,o.classList.add("go")}setAssist(t){this.assistText.textContent=t??"",this.assist.classList.toggle("on",!!t||!this.skipBtn.hidden)}setSkipOffer(t,e){this.skipBtn.hidden=!t,t&&e&&(this.skipBtn.onclick=e),this.assist.classList.toggle("on",t||!!this.assistText.textContent)}onJump(t){this.spineDots.forEach(e=>{const s=e.dataset.sector;e.addEventListener("click",()=>t(s))})}syncStats(){this.rankName.textContent=this.state.rank,this.rankXp.textContent=`${this.state.xp} XP`,this.rankBar.style.width=`${Math.round(this.state.rankPct*100)}%`,this.shardCount.textContent=`${this.state.collected}/${this.state.totalShards}`}pop(t){t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")}setVisible(t){this.root.classList.toggle("on",t)}fadeHint(){this.hint.classList.add("fade")}setReticle(t,e,s){this.reticle.classList.toggle("on",s),s&&(this.reticle.style.transform=`translate(-50%, -50%) translate(${t*50}vw, ${e*50}vh)`)}update(t,e,s){e.objectiveTitle!==this.lastTitle&&(this.lastTitle=e.objectiveTitle,this.objTitle.textContent=e.objectiveTitle,this.pop(this.objective)),e.objectiveDetail!==this.lastDetail&&(this.lastDetail=e.objectiveDetail,this.objDetail.textContent=e.objectiveDetail);const i=Qt.get(e.currentSectorId);i&&this.objChip.textContent!==i.code&&(this.objChip.textContent=i.code,this.objective.style.setProperty("--accent",kt(i.color)));const o=e.activeNode,a=o?o.shielded?"shield":"core":"none";a!==this.lastPhase&&(this.lastPhase=a,this.boss.classList.toggle("on",a!=="none"),o&&(this.bossName.textContent=o.def.name+" NODE",this.boss.style.setProperty("--accent",kt(o.def.color))),this.bossPhase.textContent=a==="shield"?"Shield integrity":a==="core"?"Core exposed":"",this.boss.classList.toggle("breached",a==="core")),o&&(this.bossShield.style.width=`${o.shieldPct*100}%`,this.bossCore.style.width=`${o.corePct*100}%`);const n=e.progress(t);this.spineFill.style.setProperty("--fill",`${(n*100).toFixed(1)}%`),this.spineDots.forEach((u,g)=>{const f=this.state.isDecrypted(T[g].id);u.classList.toggle("done",f),u.classList.toggle("active",g===e.targetIndex)});const r=Math.round(t.speed),d=t.held?"HOLD":String(r);this.speedNum.textContent!==d&&(this.speedNum.textContent=d),this.speedUnit.hidden=t.held,this.boostPip.classList.toggle("on",t.boosting),this.hullBar.style.width=`${Math.max(0,t.integrity)*100}%`;const l=t.integrity<.35;this.hullWrap.classList.toggle("low",l),l?(this.lowHullSince===0&&(this.lowHullSince=s),this.hullWrap.classList.toggle("critical",s-this.lowHullSince>.4)):(this.lowHullSince=0,this.hullWrap.classList.remove("critical"))}}class Li{constructor(t,e,s){this.state=e,this.onContinue=s,this.eyebrow=h("div",{class:"codex__eyebrow"}),this.title=h("h2",{class:"codex__title"}),this.sub=h("div",{class:"codex__sub"}),this.pips=h("div",{class:"pips"}),this.pipLabel=h("span"),this.body=h("div",{class:"codex__body scroll",role:"region","aria-label":"Field note text"}),this.continueBtn=h("button",{class:"btn btn--primary codex__continue",type:"button",text:"Continue the run",onclick:()=>{this.gating=!1,this.close(),this.onContinue()}}),this.closeBtn=h("button",{class:"codex__close",type:"button","aria-label":"Close field note",html:z.close,onclick:()=>this.close()}),this.more=h("button",{class:"codex__more",type:"button","aria-label":"Scroll down through the field note",onclick:()=>this.body.scrollBy({top:this.body.clientHeight*.85,behavior:"smooth"})},[h("span",{class:"codex__moreText"}),h("span",{class:"codex__moreArrow",text:"↓"})]),this.moreText=this.more.querySelector(".codex__moreText"),this.body.addEventListener("scroll",()=>this.syncScroll(),{passive:!0}),this.foot=h("footer",{class:"codex__foot"},[this.more,this.continueBtn]),this.root=h("aside",{class:"codex",role:"complementary","aria-label":"Sector field note","aria-hidden":"true"},[h("header",{class:"codex__head"},[h("div",{},[this.eyebrow,this.title,this.sub]),h("a",{class:"exit",href:"./#signal",text:"← Portfolio"}),this.closeBtn]),h("div",{class:"codex__progress"},[this.pips,this.pipLabel]),this.body,this.foot]),t.append(this.root),M.on("shard:collect",({sector:i})=>{if(this.current?.id!==i)return;!!this.root.querySelector(".cx-bonus.locked")&&this.state.isDecrypted(i)?this.render(this.current):this.syncProgress()}),M.on("sector:decrypted",({id:i})=>{this.current?.id===i&&this.render(this.current)}),this.root.addEventListener("keydown",i=>this.onKeydown(i)),new ResizeObserver(()=>this.syncScroll()).observe(this.body)}root;eyebrow;title;sub;pips;pipLabel;body;foot;more;moreText;continueBtn;closeBtn;current=null;lastFocus=null;gating=!1;get isOpen(){return this.root.classList.contains("on")}open(t,e=!1){const s=Qt.get(t);s&&(this.lastFocus=document.activeElement,this.current=s,this.gating=e,this.render(s),this.foot.hidden=!e,this.root.classList.add("on"),this.root.setAttribute("aria-hidden","false"),this.body.scrollTop=0,this.syncScroll(),e?(this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-modal","true")):(this.root.setAttribute("role","complementary"),this.root.removeAttribute("aria-modal")),(e?this.continueBtn:this.closeBtn).focus({preventScroll:!0}),M.emit("codex:open",{id:t}))}close(t=!0){this.isOpen&&(M.emit("codex:close",void 0),this.root.contains(document.activeElement)&&(this.root.parentElement?.focus({preventScroll:!0}),this.lastFocus instanceof HTMLElement&&this.lastFocus.focus({preventScroll:!0})),this.root.classList.remove("on"),this.root.setAttribute("aria-hidden","true"),this.gating&&(this.gating=!1,t&&this.onContinue()))}get isGating(){return this.gating}onKeydown(t){const e={ArrowDown:120,ArrowUp:-120,PageDown:1,PageUp:-1,Home:-1e9,End:1e9};if(t.key in e&&this.isOpen&&this.root.contains(document.activeElement)){const n=t.key==="PageDown"||t.key==="PageUp"?e[t.key]*this.body.clientHeight*.85:e[t.key];t.preventDefault();const r=t.key==="PageDown"||t.key==="PageUp";this.body.scrollBy({top:n,behavior:r?"smooth":"auto"});return}if(t.key!=="Tab"||!this.gating)return;const s=Array.from(this.root.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(n=>n.getClientRects().length>0&&!n.closest("[hidden]"));if(!s.length)return;const i=s[0],o=s[s.length-1],a=document.activeElement;t.shiftKey&&(a===i||!this.root.contains(a))?(t.preventDefault(),o.focus()):!t.shiftKey&&(a===o||!this.root.contains(a))&&(t.preventDefault(),i.focus())}syncScroll(){const t=this.body,e=t.scrollHeight-t.clientHeight-t.scrollTop,s=e>24;if(this.root.classList.toggle("has-more",s),t.scrollHeight-t.clientHeight>4?t.setAttribute("tabindex","0"):t.removeAttribute("tabindex"),s){const o=e/Math.max(1,t.clientHeight);this.moreText.textContent=o>1.4?`${Math.ceil(o)} pages`:"More"}}syncProgress(){if(!this.current)return;const t=this.state.shardsIn(this.current.id).length,e=this.current.shards;this.pips.replaceChildren(...Array.from({length:e},(s,i)=>h("i",{class:i<t?"pip on":"pip"}))),this.pipLabel.textContent=t>=e?"decrypted":`${t}/${e} shards recovered`}render(t){this.root.style.setProperty("--accent",kt(t.color)),this.root.style.setProperty("--accent-soft",ts(t.color,.16)),this.eyebrow.textContent=`${t.code} / Field note`,this.title.textContent=t.name,this.sub.textContent=t.subtitle;const e=[h("p",{class:"cx-lead",text:t.note}),h("p",{class:"cx-para",text:t.detail})],s=this.state.isDecrypted(t.id);e.push(this.bonus(t,s)),this.body.replaceChildren(...e),this.syncProgress(),requestAnimationFrame(()=>this.syncScroll())}bonus(t,e){const s=h("div",{class:"cx-bonus__tag"},[h("span",{html:e?z.unlock:z.lock}),h("span",{text:e?"Inside the engine":"More to recover"})]),i=e?[h("p",{class:"cx-para",text:t.bonus})]:[h("p",{class:"cx-bonus__locked-copy",text:`Recover all ${t.shards} shards in this sector to reveal the last detail.`})];return h("div",{class:e?"cx-bonus":"cx-bonus locked"},[s,...i])}}class Fi{root;live;held=[];holding=!1;constructor(t){this.root=h("div",{class:"toasts","aria-hidden":"true"}),this.live=h("div",{class:"sr-only",role:"status","aria-live":"polite"}),t.append(this.root,this.live),M.on("codex:open",()=>{this.holding=!0}),M.on("codex:close",()=>{this.holding=!1,this.held.splice(0).forEach(([s,i,o],a)=>window.setTimeout(()=>this.show(s,i,o),500+a*700))})}push(t,e,s="trophy"){if(this.holding){this.held.push([t,e,s]),this.live.textContent=`${t}. ${e}`;return}this.show(t,e,s)}show(t,e,s){const i=h("div",{class:"toast"},[h("span",{class:"toast__icon",html:z[s]}),h("div",{},[h("div",{class:"toast__name",text:t}),h("div",{class:"toast__note",text:e})])]);for(this.root.append(i),this.live.textContent=`${t}. ${e}`;this.root.children.length>3;)this.root.firstElementChild?.remove();window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),400)},3800)}}class zi{constructor(t,e,s){this.state=e,this.hooks=s,this.log=h("div",{class:"terminal__log scroll",role:"log"}),this.input=h("input",{class:"terminal__input",type:"text",autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-label":"Terminal command",placeholder:"type 'help' and press enter"});const i=h("form",{class:"terminal__form",onsubmit:o=>this.submit(o)},[h("span",{class:"terminal__prompt",text:"signal@knot:~$"}),this.input]);this.root=h("div",{class:"terminal",role:"dialog","aria-label":"Terminal","aria-hidden":"true"},[h("div",{class:"terminal__bar"},[h("span",{class:"terminal__dot"}),h("span",{text:"signal terminal — v4.0.0"}),h("button",{class:"icon-btn",type:"button","aria-label":"Close terminal",html:z.close,onclick:()=>this.toggle(!1)})]),this.log,i]),t.append(this.root),this.register(),this.input.addEventListener("keydown",o=>this.onKey(o)),this.print("SIGNAL terminal ready.","ok"),this.print("Type 'help' for commands. Press ~ or Esc to close.")}root;log;input;history=[];historyIndex=-1;commands=new Map;register(){const t=e=>this.commands.set(e.name,e);t({name:"help",help:"list every command",run:()=>{this.print("Available commands:","ok");for(const e of this.commands.values())this.print(`  ${(e.name+(e.args?" "+e.args:"")).padEnd(20)} ${e.help}`)}}),t({name:"whoami",help:"identify the current pilot",run:()=>this.print(`Pilot rank  ${this.state.rank}  /  ${this.state.xp} XP`,"ok")}),t({name:"sectors",help:"list every sector and its status",run:()=>{for(const e of T){const s=this.state.shardsIn(e.id).length,i=s>=e.shards?"DECRYPTED":this.state.hasVisited(e.id)?"VISITED  ":"UNKNOWN  ";this.print(`  ${e.code}  ${e.name.padEnd(14)} ${i}  ${s}/${e.shards} shards`)}}}),t({name:"warp",args:"<sector>",help:"jump straight to a sector",run:e=>{const s=(e[0]??"").toLowerCase();if(!s){this.print(`usage: warp <${T.map(o=>o.id).join("|")}>`,"err");return}const i=T.find(o=>o.id===s)??T.find(o=>o.name.toLowerCase().replace(/\s+/g,"")===s.replace(/\s+/g,""))??T.find(o=>o.id.startsWith(s));if(!i){this.print(`no sector matching "${s}". try: ${T.map(o=>o.id).join(", ")}`,"err");return}this.print(`warping to ${i.name}…`,"ok"),this.state.unlock("warp"),this.hooks.warp(i.id),this.toggle(!1)}}),t({name:"stack",help:"how the game runs",run:()=>{this.print("Flight    TypeScript / fixed 60 Hz simulation"),this.print("Graphics  Three.js / WebGL 2 / GLSL"),this.print("Sound     Web Audio / real-time synthesis"),this.print("Saves     Local storage in this browser")}}),t({name:"brief",help:"read all six field notes",run:()=>{this.hooks.brief(!0),this.toggle(!1)}}),t({name:"status",help:"your progress on this run",run:()=>{this.print(`rank     ${this.state.rank}`,"ok"),this.print(`xp       ${this.state.xp}`),this.print(`shards   ${this.state.collected}/${this.state.totalShards}`),this.print(`sectors  ${this.state.data.visited.length}/${T.length} visited`),this.print(`kills    ${this.state.kills}`),this.print(`nodes    ${this.state.nodesBroken}/${T.length} broken`),this.print(`awards   ${this.state.data.achievements.length} unlocked`)}}),t({name:"music",args:"[on|off]",help:"toggle the score, or see what is playing",run:e=>{const s=(e[0]??"").toLowerCase();if(s&&s!=="on"&&s!=="off"){this.print("usage: music [on|off]","err");return}const i=this.hooks.music(s?s==="on":void 0);i.on?(this.print(`music  on — now playing "${i.track}"`,"ok"),this.print("       synthesised live in WebAudio; every sector has its own key and tempo.")):this.print("music  off — effects still play. `music on` to bring it back.","ok")}}),t({name:"dossier",args:"<sector>",help:"open a sector’s field note",run:e=>{const s=(e[0]??"").toLowerCase(),i=T.find(o=>o.id===s||o.name.toLowerCase().startsWith(s));if(!s||!i){this.print("usage: dossier <origin|ventures|forge|arcade|track|uplink>","err");return}this.hooks.dossier(i.id),this.print(`opening ${i.name} field note`,"ok")}}),t({name:"restart",help:"fly the corridor again, keeping your progress",run:()=>{this.print("re-entering the corridor at ORIGIN…","ok"),this.hooks.restart()}}),t({name:"reset",help:"wipe progress and start over",run:()=>{this.print("progress wiped. fly safe.","ok"),this.hooks.reset()}}),t({name:"clear",help:"clear the log",run:()=>this.log.replaceChildren()}),t({name:"sudo",help:"do not",run:()=>this.print("Nice try. Everything here is already yours to read.","err")})}print(t,e=""){this.log.append(h("p",{class:e,text:t})),this.log.scrollTop=this.log.scrollHeight}submit(t){t.preventDefault();const e=this.input.value.trim();if(this.input.value="",!e)return;this.log.append(h("p",{class:"echo",text:e})),this.history.unshift(e),this.historyIndex=-1;const[s,...i]=e.split(/\s+/),o=this.commands.get(s.toLowerCase());if(o)o.run(i);else{const a=this.closest(s.toLowerCase());this.print(a?`command not found: ${s} — did you mean "${a}"?`:`command not found: ${s}. try 'help'.`,"err")}this.log.scrollTop=this.log.scrollHeight}closest(t){let e=null,s=1/0;for(const i of this.commands.keys()){const o=ji(t,i);o<s&&(s=o,e=i)}return s<=Math.max(2,Math.floor(t.length/2))?e:null}onKey(t){if(t.key==="ArrowUp"){if(t.preventDefault(),this.history.length===0)return;this.historyIndex=Math.min(this.historyIndex+1,this.history.length-1),this.input.value=this.history[this.historyIndex]}else if(t.key==="ArrowDown")t.preventDefault(),this.historyIndex=Math.max(this.historyIndex-1,-1),this.input.value=this.historyIndex===-1?"":this.history[this.historyIndex];else if(t.key==="Tab"&&!t.shiftKey&&this.input.value.trim()){const e=this.input.value.trim().toLowerCase(),s=[...this.commands.keys()].find(i=>i.startsWith(e));s&&this.input.value!==s+" "&&(t.preventDefault(),this.input.value=s+" ")}}get isOpen(){return this.root.classList.contains("on")}toggle(t){const e=t??!this.isOpen;!e&&this.root.contains(document.activeElement)&&this.root.parentElement?.focus({preventScroll:!0}),this.root.classList.toggle("on",e),this.root.setAttribute("aria-hidden",e?"false":"true"),e&&(this.state.unlock("terminal"),this.input.focus())}}function ji(c,t){const e=c.length,s=t.length;if(!e)return s;if(!s)return e;let i=Array.from({length:s+1},(o,a)=>a);for(let o=1;o<=e;o++){const a=[o];for(let n=1;n<=s;n++)a[n]=Math.min(i[n]+1,a[n-1]+1,i[n-1]+(c[o-1]===t[n-1]?0:1));i=a}return i[s]}class Bi{root;soundBtn;briefBtn;constructor(t,e,s){this.soundBtn=h("button",{class:"icon-btn",type:"button","aria-label":"Toggle sound","aria-pressed":String(!s),html:s?z.mute:z.sound,onclick:()=>this.syncSound(e.toggleSound())}),this.briefBtn=h("button",{class:"icon-btn",type:"button","aria-label":"Read field notes",title:"Field notes (B)",html:z.doc,onclick:()=>e.toggleBrief()});const i=h("button",{class:"icon-btn",type:"button","aria-label":"Controls and pause menu",title:"Controls (H)",html:z.help,onclick:()=>e.toggleHelp()}),o=h("button",{class:"icon-btn",type:"button","aria-label":"Toggle terminal",html:z.terminal,onclick:()=>e.toggleTerminal()});this.root=h("header",{class:"topbar"},[h("a",{class:"exit",href:"./#signal",text:"← Portfolio"}),h("span",{class:"brand__mark",text:"SIGNAL"}),h("nav",{class:"toolbar","aria-label":"Site controls"},[i,o,this.briefBtn,this.soundBtn])]),t.append(this.root)}syncSound(t){this.soundBtn.innerHTML=t?z.mute:z.sound,this.soundBtn.setAttribute("aria-pressed",String(!t))}}class Ri{constructor(t,e,s){this.state=e,this.handlers=s,this.stats=h("div",{class:"finale__stats"}),this.closeBtn=h("button",{class:"btn",type:"button",text:"Keep flying",onclick:()=>this.hide()}),this.root=h("div",{class:"finale",role:"dialog","aria-modal":"true","aria-label":"Run complete","aria-hidden":"true"},[h("div",{class:"finale__card"},[h("div",{class:"finale__tag"},[h("span",{html:z.trophy}),h("span",{text:"Transmission complete"})]),h("h2",{class:"finale__title",text:"Uplink established."}),h("p",{class:"finale__copy",text:"You reached the last gate. Your next flight skips the fights at every gate you cleared. To fight them again, reset your progress in the pause menu."}),this.stats,h("div",{class:"finale__actions"},[h("a",{class:"btn btn--primary",href:"./#signal",text:"← Back to portfolio"}),h("button",{class:"btn",type:"button",text:"Fly it again",onclick:()=>this.handlers.restart()}),this.closeBtn])])]),t.append(this.root),this.root.addEventListener("keydown",i=>{if(i.key!=="Tab")return;const o=this.root.querySelector("a");i.shiftKey&&document.activeElement===o?(i.preventDefault(),this.closeBtn.focus()):!i.shiftKey&&document.activeElement===this.closeBtn&&(i.preventDefault(),o.focus())})}root;stats;closeBtn;show(){const t=Math.floor((performance.now()-this.state.startedAt)/6e4),e=Math.floor((performance.now()-this.state.startedAt)%6e4/1e3),s=[["Rank",this.state.rank],["XP",String(this.state.xp)],["Shards",`${this.state.collected}/${this.state.totalShards}`],["Awards",`${this.state.data.achievements.length}/${te.length}`],["Flight time",`${t}m ${String(e).padStart(2,"0")}s`]];this.stats.replaceChildren(...s.map(([i,o])=>h("div",{class:"finale__stat"},[h("b",{text:o}),h("span",{text:i})]))),this.root.classList.add("on"),this.root.setAttribute("aria-hidden","false"),this.root.querySelector("a").focus()}hide(){this.isOpen&&(this.root.parentElement?.focus({preventScroll:!0}),this.root.classList.remove("on"),this.root.setAttribute("aria-hidden","true"),this.handlers.close())}get isOpen(){return this.root.classList.contains("on")}}class Ii{root;name;brief;counter;timer=0;constructor(t){this.name=h("h2",{class:"card__name"}),this.brief=h("p",{class:"card__brief"}),this.counter=h("div",{class:"card__counter"}),this.root=h("div",{class:"mcard","aria-hidden":"true"},[h("div",{class:"mcard__inner"},[h("div",{class:"card__rule"}),this.counter,this.name,this.brief,h("div",{class:"card__rule"})])]),t.append(this.root),M.on("mission:card",e=>this.show(e)),M.on("wave:spawn",()=>this.hide())}show(t){matchMedia("(prefers-reduced-motion: reduce)").matches||(this.root.style.setProperty("--accent",kt(t.color)),this.name.textContent=t.name,this.brief.textContent=t.brief,this.counter.textContent=`Sector ${t.index+1} of ${t.total}`,this.root.classList.remove("on"),this.root.offsetWidth,this.root.classList.add("on"),document.body.classList.add("card-open"),window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.hide(),3200))}hide(){window.clearTimeout(this.timer),this.root.classList.remove("on"),document.body.classList.remove("card-open")}}class Oi{constructor(t,e,s){this.state=e,this.handlers=s,this.closeBtn=h("button",{class:"ov__close",type:"button","aria-label":"Resume",html:z.close,onclick:()=>this.close()}),this.panes={controls:this.buildControls(),sectors:this.buildSectors(),record:h("div",{class:"ov__pane"})},this.recordBody=this.panes.record;const i=(o,a)=>h("button",{class:"ov__tab",type:"button",role:"tab",id:`tab-${o}`,"aria-controls":`panel-${o}`,text:a,onclick:()=>this.select(o)});this.tabs={controls:i("controls","Controls"),sectors:i("sectors","Sectors"),record:i("record","Record")},this.root=h("div",{class:"ov",role:"dialog","aria-modal":"true","aria-label":"Paused",hidden:!0},[h("div",{class:"ov__scrim",onclick:()=>this.close()}),h("div",{class:"ov__panel"},[h("header",{class:"ov__head"},[h("div",{},[h("div",{class:"ov__eyebrow",text:"Paused"}),h("h2",{class:"ov__title",text:"SIGNAL"})]),h("a",{class:"exit",href:"./#signal",text:"← Portfolio"}),this.closeBtn]),h("div",{class:"ov__tabs",role:"tablist"},[this.tabs.controls,this.tabs.sectors,this.tabs.record]),h("div",{class:"ov__body",tabindex:"0"},[this.panes.controls,this.panes.sectors,this.panes.record]),h("footer",{class:"ov__foot"},[h("button",{class:"btn btn--primary",type:"button",text:"Resume flight",onclick:()=>this.close()}),h("button",{class:"btn",type:"button",text:"Field notes",onclick:()=>{this.close(),this.handlers.brief()}}),h("button",{class:"btn",type:"button",text:"Restart the flight",onclick:()=>{this.close(),this.handlers.restart()}}),this.resetBtn=h("button",{class:"btn btn--ghost",type:"button",text:"Reset progress",onclick:()=>this.onResetClick()})])])]),this.root.addEventListener("keydown",o=>this.onKeydown(o)),t.append(this.root),this.select("controls")}root;tabs;panes;current="controls";closeBtn;lastFocus=null;recordBody;resetBtn;resetArmed=0;focusables(){return Array.from(this.root.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(e=>!e.hasAttribute("hidden")&&e.offsetParent!==null)}onKeydown(t){if(t.target instanceof HTMLElement&&t.target.matches("[role=tab]")&&["ArrowRight","ArrowLeft"].includes(t.key)){t.preventDefault();const a=Object.keys(this.tabs),n=a[(a.indexOf(this.current)+(t.key==="ArrowLeft"?-1:1)+a.length)%a.length];this.select(n),this.tabs[n].focus();return}if(t.key!=="Tab")return;const e=this.focusables();if(e.length===0)return;const s=e[0],i=e[e.length-1],o=document.activeElement;t.shiftKey&&(o===s||!this.root.contains(o))?(t.preventDefault(),i.focus()):!t.shiftKey&&(o===i||!this.root.contains(o))&&(t.preventDefault(),s.focus())}onResetClick(){if(!this.resetArmed){this.resetBtn.textContent="Tap again to wipe everything",this.resetBtn.classList.add("armed"),this.resetArmed=window.setTimeout(()=>this.disarmReset(),4e3);return}this.disarmReset(),this.handlers.reset(),this.renderRecord(),this.syncSectors()}disarmReset(){window.clearTimeout(this.resetArmed),this.resetArmed=0,this.resetBtn.textContent="Reset progress",this.resetBtn.classList.remove("armed")}buildControls(){const t=(e,s)=>h("div",{class:"keys__row"},[h("div",{class:"keys__combo"},e.map(i=>h("kbd",{text:i}))),h("span",{text:s})]);return h("div",{class:"ov__pane"},[h("p",{class:"ov__lead",text:"Flight is automatic. Steer around incoming fire and shoot through the shield and core at each gate to recover a field note."}),h("div",{class:"keys"},[h("h3",{text:"Mouse & keyboard"}),t(["Mouse"],"Steer — the ship flies to your cursor"),t(["W","A","S","D"],"Steer without the mouse"),t(["Click"],"Fire"),t(["Space"],"Fire"),t(["Shift"],"Boost"),t(["C"],"Brake"),h("h3",{text:"Interface"}),t(["H"],"This panel"),t(["Esc"],"Close a panel / pause"),t(["B"],"Field notes"),t(["M"],"Mute"),t(["~"],"Terminal"),h("h3",{text:"Touch"}),h("p",{class:"ov__note",text:"Drag anywhere to fly. The guns fire on their own. Boost is the button in the bottom-right corner."})]),h("p",{class:"ov__note",text:"You cannot lose. Taking fire costs hull integrity, the frame goes red, and it repairs itself. You can read all six notes from this menu at any time."})])}buildSectors(){return h("div",{class:"ov__pane"},[h("p",{class:"ov__lead",text:"Choose a sector to fly there. Cleared sectors take you straight to the field note."}),h("div",{class:"jump"},T.map(t=>h("button",{class:"jump__item",type:"button",style:`--accent:${kt(t.color)}`,onclick:()=>{this.close(),this.handlers.jump(t.id)}},[h("span",{class:"jump__code",text:t.code}),h("span",{class:"jump__name",text:t.name}),h("span",{class:"jump__sub",text:t.subtitle}),h("span",{class:"jump__state","data-id":t.id})])))])}renderRecord(){const t=new Set(this.state.achievements);this.recordBody.replaceChildren(h("div",{class:"record__stats"},[Ft(`${this.state.collected}/${this.state.totalShards}`,"Data shards"),Ft(String(this.state.kills),"Hostiles destroyed"),Ft(`${this.state.nodesBroken}`,"Nodes broken"),Ft(this.state.rank,`${this.state.xp} XP`)]),h("ul",{class:"record__list"},te.map(e=>h("li",{class:t.has(e.id)?"record__item on":"record__item"},[h("span",{class:"record__icon",html:t.has(e.id)?z.trophy:z.lock}),h("div",{},[h("b",{text:e.name}),h("span",{text:e.note})])]))),h("p",{class:"ov__note",text:"Progress is stored in this browser only."}))}select(t){this.current=t;for(const e of Object.keys(this.tabs))this.tabs[e].classList.toggle("on",e===t),this.tabs[e].setAttribute("aria-selected",String(e===t)),this.tabs[e].tabIndex=e===t?0:-1,this.panes[e].id=`panel-${e}`,this.panes[e].setAttribute("role","tabpanel"),this.panes[e].setAttribute("aria-labelledby",`tab-${e}`),this.panes[e].hidden=e!==t;t==="record"&&this.renderRecord(),t==="sectors"&&this.syncSectors()}syncSectors(){for(const t of T){const e=this.panes.sectors.querySelector(`[data-id="${t.id}"]`);if(!e)continue;const s=this.state.isDecrypted(t.id),i=this.state.hasVisited(t.id);e.textContent=s?"Decrypted":i?"Reached":"Fly here",e.className=s?"jump__state done":i?"jump__state seen":"jump__state"}}get isOpen(){return!this.root.hidden}open(t="controls"){this.lastFocus=document.activeElement,this.root.hidden=!1,this.setSiblingsInert(!0),document.body.classList.add("ov-open"),this.select(t),requestAnimationFrame(()=>{this.root.classList.add("on"),this.tabs[this.current].focus()})}close(){this.root.hidden||(this.disarmReset(),this.root.classList.remove("on"),this.root.hidden=!0,this.setSiblingsInert(!1),document.body.classList.remove("ov-open"),this.handlers.resume(),this.lastFocus instanceof HTMLElement&&this.lastFocus.focus())}setSiblingsInert(t){const e=this.root.parentElement;for(const s of Array.from(document.body.children))s!==e&&(s.inert=t);if(e)for(const s of Array.from(e.children))s!==this.root&&(s.inert=t)}toggle(t="controls"){this.isOpen?this.close():this.open(t)}}const Ft=(c,t)=>h("div",{class:"record__stat"},[h("b",{text:c}),h("span",{text:t})]);class Hi{constructor(t,e){this.input=e;const s=h("button",{class:"tc__btn tc__boost",type:"button","aria-label":"Boost",text:"BOOST"}),i=a=>n=>{n.preventDefault(),this.input.touchBoost=a,s.classList.toggle("held",a)};s.addEventListener("pointerdown",i(!0)),s.addEventListener("pointerup",i(!1)),s.addEventListener("pointercancel",i(!1)),s.addEventListener("pointerleave",i(!1));const o=h("div",{class:"tc__hint",text:"drag anywhere to fly"});this.root=h("div",{class:"tc","aria-hidden":"false"},[o,s]),t.append(this.root)}root;setVisible(t){this.root.classList.toggle("on",t)}retireHint(){this.root.classList.add("learned")}}const rt=1/60,fe=5;class Gi{constructor(t){this.audio=t;const e=document.getElementById("stage");this.ui=document.getElementById("ui"),this.ui.tabIndex=-1,this.engine=new ps(e),this.input=new ms(e),this.particles=new _i(this.engine.renderer.getPixelRatio(),this.engine.tier.particles),this.impacts=new Ai,this.engine.scene.add(this.particles.object,this.impacts.object),this.world=new ii(this.engine.scene,this.particles,this.impacts,this.engine.tier.starCount,this.engine.renderer.getPixelRatio(),this.engine.tier.detail),this.engine.scene.add(this.world.group),this.ship=new ri,this.engine.scene.add(this.ship.object,this.ship.trail.object),this.rig=new li(this.engine.camera),this.engine.scene.add(this.engine.camera),this.engine.camera.add(this.speedLines.object),this.combat=new vi(this.world.route,this.particles,this.impacts,{onKill:(s,i,o)=>{this.state.recordKill(o),this.director.reportKill(i),this.chain=this.elapsed-this.lastKillAt<2.4?this.chain+1:1,this.lastKillAt=this.elapsed,this.hud.setChain(this.chain),this.chain>=5&&this.state.unlock("chain-5"),this.popAt(i,`+${o}`,"xp"),this.audio.pop(1,this.chain),this.rig.addShake(.2),this.rig.kick(1.4),this.engine.punch(.1),this.hitStop(.12,.035)},onPlayerHit:()=>{this.audio.hurt(),this.rig.addShake(.55,2.6),this.rig.kick(-2.5),this.engine.punch(.22),this.chain=0,this.hud.setChain(0)},onShoot:()=>{this.audio.shoot(),this.ship.kickback()},onEnemyHit:(s,i)=>{this.hud.hitMarker(i),i||this.audio.ping()}}),this.engine.scene.add(this.combat.group),this.pickups=new yi(this.particles,this.impacts,(s,i)=>{this.state.collectShard(s,i)}),this.engine.scene.add(this.pickups.group),this.director=new Mi(this.world.route,this.combat,this.pickups,this.world.sectors,this.state),this.toasts=new Fi(this.ui),this.hud=new Ei(this.ui,this.state,this.input.coarse),this.card=new Ii(this.ui),this.codex=new Li(this.ui,this.state,()=>this.director.advance(this.ship)),this.terminal=new zi(this.ui,this.state,{music:s=>(s!==void 0&&(this.state.setMusic(s),this.audio.setMusic(s),this.audio.unlock()),{on:this.audio.musicOn,track:this.audio.trackName}),warp:s=>this.warpTo(s),brief:s=>this.setBrief(s),reset:()=>this.resetProgress(),restart:()=>this.restartRun(),dossier:s=>{this.terminal.toggle(!1),this.codex.open(s,!1)}}),this.topbar=new Bi(this.ui,{toggleSound:()=>this.toggleSound(),toggleBrief:()=>this.setBrief(!this.briefMode),toggleTerminal:()=>this.terminal.toggle(),toggleHelp:()=>this.togglePause()},this.state.data.muted),this.overlay=new Oi(this.ui,this.state,{resume:()=>this.resumeFromPause(),jump:s=>this.warpTo(s),brief:()=>this.setBrief(!0),reset:()=>this.resetProgress(),restart:()=>this.restartRun()}),this.complete=new Ri(this.ui,this.state,{close:()=>{this.running=!this.briefMode,this.lastFrame=performance.now()},restart:()=>this.restartRun()}),this.input.coarse&&(this.touch=new Hi(this.ui,this.input)),this.hud.onJump(s=>this.warpTo(s)),this.wireEvents(),this.warmUp()}engine;state=new xs;input;world;ship;rig;particles;impacts;speedLines=new Di;combat;pickups;director;ui;hud;codex;toasts;terminal;revealTimer=0;topbar;complete;card;overlay;touch=null;running=!1;paused=!1;hiddenPause=!1;briefMode=!1;accumulator=0;elapsed=0;lastFrame=0;rafId=0;hintTimer=0;hintRetired=!1;hintMoved=!1;accent=new y(5104065);hullAtNode=1;dilation=1;dilationHold=0;chain=0;lastKillAt=-10;heartbeatIn=0;wasBoosting=!1;proj=new p;wireEvents(){M.on("achievement",({id:t,name:e,note:s})=>{this.toasts.push(e,s),this.audio.ui(),t==="rank"&&this.audio.rankUp()}),M.on("shard:collect",({xp:t})=>{this.audio.shard(this.state.streak),this.rig.addShake(.1),this.popAt(this.ship.object.position,`+${t} XP`,"shard")}),M.on("sector:enter",({id:t})=>{this.audio.enterSector(),this.audio.setSector(T.findIndex(s=>s.id===t)),this.running&&(this.engine.warp(1),this.rig.kick(14));const e=Qt.get(t);e&&document.documentElement.style.setProperty("--accent",`#${e.color.toString(16).padStart(6,"0")}`)}),M.on("assist:hint",({text:t})=>this.hud.setAssist(t)),M.on("assist:autofire",()=>{this.toasts.push("Auto-fire engaged","Your guns will fire on their own from here","shard"),this.hud.setAssist(this.input.coarse?"Auto-fire engaged. Drag to steer.":"Auto-fire engaged. Steer with the mouse or WASD.")}),M.on("assist:skip",({on:t})=>{this.hud.setSkipOffer(t,()=>this.director.skipToDossier(this.ship)),t||this.hud.setAssist(null)}),M.on("wave:spawn",()=>{this.audio.alarm()}),M.on("wave:clear",()=>this.audio.waveClear()),M.on("node:armed",()=>{this.hullAtNode=this.ship.integrity,this.rig.addShake(.3)}),M.on("node:breached",({id:t})=>{this.audio.shieldBreak(),this.rig.addShake(.6),this.rig.kick(6),this.hitStop(.2,.09);const e=this.world.sector(t);e&&this.engine.shockwave(e.position,.7,.8)}),M.on("sector:decrypted",({id:t,broken:e})=>{if(e){this.audio.nodeBreak(),this.rig.addShake(1.1,1.2),this.rig.kick(16),this.engine.punch(.55),this.hitStop(.15,.24);const s=this.world.sector(t);s&&(this.engine.shockwave(s.position,1.3,1.15),this.popAt(s.position,"DECRYPTED","big")),this.chain=0,this.hud.setChain(0),this.state.recordNode(this.hullAtNode>=.999)}else this.audio.enterSector();this.card.hide(),this.revealTimer=window.setTimeout(()=>{this.director.phase==="dossier"&&this.director.currentSectorId===t&&(this.terminal.toggle(!1),this.codex.open(t,!0))},e?850:220)}),M.on("codex:open",()=>{document.body.classList.add("codex-open")}),M.on("codex:close",()=>{document.body.classList.remove("codex-open")}),M.on("complete",()=>{this.revealTimer=window.setTimeout(()=>{this.director.phase==="complete"&&(this.terminal.toggle(!1),this.complete.show())},1200)}),M.on("run:parked",()=>{this.complete.show()}),document.addEventListener("keydown",t=>this.onKey(t)),document.addEventListener("visibilitychange",()=>{if(this.audio.setHidden(document.hidden),document.hidden){this.running&&(this.hiddenPause=this.paused=!0);return}this.lastFrame=performance.now(),this.hiddenPause&&!this.overlay.isOpen&&(this.hiddenPause=!1,this.paused=!1)})}onKey(t){if(t.ctrlKey||t.metaKey||t.altKey||t.repeat)return;if(this.briefMode){(t.key==="Escape"||t.key.toLowerCase()==="b")&&this.setBrief(!1);return}if(this.complete.isOpen||this.overlay.isOpen){t.key==="Escape"?this.overlay.isOpen?this.overlay.close():this.complete.hide():this.overlay.isOpen&&["h","?"].includes(t.key.toLowerCase())&&this.overlay.close();return}const e=t.target instanceof HTMLInputElement||t.target instanceof HTMLTextAreaElement;if(t.key==="`"||t.key==="~"){t.preventDefault(),this.codex.isGating||this.terminal.toggle();return}if(e){t.key==="Escape"&&this.terminal.toggle(!1);return}if(t.key==="Escape"){this.terminal.isOpen?this.terminal.toggle(!1):this.codex.isOpen?this.codex.close():this.togglePause();return}const s=t.key.toLowerCase();(s==="h"||s==="?")&&this.togglePause(),s==="b"&&this.setBrief(!this.briefMode),s==="m"&&this.topbar.syncSound(this.toggleSound())}warmUp(){const t=[];this.engine.scene.traverse(e=>{e.visible||(t.push(e),e.visible=!0)}),this.engine.renderer.compile(this.engine.scene,this.engine.camera);for(const e of t)e.visible=!1}start(){this.state.markIntroSeen(),this.director.start(this.ship),this.rig.snap(this.ship),this.rig.addShake(.5),this.audio.boost(),this.engine.warp(1),this.rig.kick(14),this.running=!0,this.paused=!1,this.hud.setVisible(!0),this.touch?.setVisible(!0),this.lastFrame=performance.now(),this.hintTimer=window.setTimeout(()=>this.hud.fadeHint(),14e3),this.tick(this.lastFrame)}hitStop(t,e){this.dilation=Math.min(this.dilation,t),this.dilationHold=Math.max(this.dilationHold,e)}popAt(t,e,s){if(!this.running)return;const i=this.proj.copy(t).project(this.engine.camera);i.z>1||Math.abs(i.x)>1.1||Math.abs(i.y)>1.1||this.hud.floater(i.x,i.y,e,s)}moodNow(){return this.briefMode?"silent":this.director.phase==="complete"||this.complete.isOpen?"finale":this.running?this.paused||this.overlay.isOpen||this.terminal.isOpen?"paused":this.codex.isOpen?"dossier":this.director.phase==="node"?"boss":this.combat.aliveCount>0?"combat":"travel":"title"}toggleSound(){const t=!this.state.data.muted;return this.state.setMuted(t),this.audio.unlock(),this.audio.setMuted(t),t}togglePause(){this.briefMode||(this.overlay.isOpen?this.overlay.close():(this.pauseForPanel(),this.overlay.open()))}pauseForPanel(){this.paused=!0}resumeFromPause(){this.paused=!1,this.hiddenPause=!1,this.lastFrame=performance.now()}setBrief(t){if(t===this.briefMode)return t;if(this.briefMode=t,t?(this.terminal.toggle(!1),this.overlay.close(),this.card.hide(),this.audio.setMood("silent"),this.audio.setMuted(!0)):(this.audio.setMuted(this.state.data.muted),this.lastFrame=performance.now()),this.state.setBrief(t),es(t),!t){const e=this.codex.isGating?".codex__continue":"#ui";document.querySelector(e)?.focus({preventScroll:!0})}return t}resumeAt(t){this.briefMode&&this.setBrief(!1),this.state.data.seenIntro||this.state.markIntroSeen(),window.clearTimeout(this.revealTimer),this.complete.hide(),this.overlay.close(),this.codex.close(!1),this.terminal.toggle(!1),t(),this.rig.snap(this.ship),this.rig.addShake(.5),this.audio.boost(),this.particles.clear(),this.impacts.clear(),this.pickups.clear(),this.hud.setAssist(null),this.hud.setSkipOffer(!1),this.hud.setVisible(!0),this.running=!0,this.paused=!1,this.lastFrame=performance.now()}warpTo(t){const e=T.findIndex(s=>s.id===t);e<0||this.resumeAt(()=>this.director.jumpTo(e,this.ship))}restartRun(){this.resumeAt(()=>this.director.replay(this.ship))}resetProgress(){this.state.reset(),this.resumeAt(()=>this.director.reset(this.ship))}tick=t=>{this.rafId=requestAnimationFrame(this.tick);const e=(t-this.lastFrame)/1e3;this.lastFrame=t;const s=P(e,0,.25);if(this.briefMode){this.audio.setMood("silent");return}const i=this.running&&!this.paused&&!this.terminal.isOpen&&!this.complete.isOpen;this.dilationHold>0?this.dilationHold-=s:this.dilation<1&&(this.dilation=this.dilation>.995?1:A(this.dilation,1,7,s));const o=s*this.dilation;if(i){this.accumulator+=o;let r=0;const d=!this.codex.isOpen;for(;this.accumulator>=rt&&r<fe;){const l=this.input.sample(d);this.ship.step(l,rt,this.elapsed,this.world.route);const u=(l.fire||this.director.autoFire)&&!this.ship.hold;this.combat.shoot(this.ship,rt,u),this.combat.update(rt,this.elapsed,this.ship),this.director.update(rt,this.ship),this.accumulator-=rt,this.elapsed+=rt,r++}r===fe&&(this.accumulator=0),!this.hintRetired&&(this.combat.shotsFired>0||this.director.autoFire)?(this.hintRetired=!0,window.clearTimeout(this.hintTimer),this.hud.fadeHint(),this.touch?.retireHint()):this.input.moved&&!this.hintMoved&&(this.hintMoved=!0,window.clearTimeout(this.hintTimer),this.hintTimer=window.setTimeout(()=>this.hud.fadeHint(),9e3))}else this.elapsed+=s;this.world.setLabelled(this.director.targetIndex),this.rig.update(this.ship,s,this.elapsed),this.ship.updateTrail(this.engine.camera),this.pickups.update(o,this.elapsed,this.ship,this.engine.camera),this.particles.update(o),this.impacts.update(o,this.engine.camera);const a=this.combat.aliveCount>0,n=this.world.update(this.elapsed,s,this.ship,this.engine.renderer.getPixelRatio(),a,this.audio.pulse);if(this.accent.copy(n),this.ship.combat=this.world.combat,this.speedLines.update(o,this.ship.speed,this.ship.boostAmount,this.engine.warpLevel,this.accent),i&&(this.ship.boosting&&!this.wasBoosting&&this.audio.boost(),this.wasBoosting=this.ship.boosting,this.ship.integrity<.35&&a?(this.heartbeatIn-=s,this.heartbeatIn<=0&&(this.audio.heartbeat(),this.heartbeatIn=.55+this.ship.integrity*2)):this.heartbeatIn=0),this.running){this.hud.update(this.ship,this.director,this.elapsed);const r=this.input.reticle;this.hud.setReticle(r.x,r.y,r.active&&!this.ship.hold&&!this.paused)}this.audio.setMood(this.moodNow()),this.engine.setPost(this.ship.boostAmount,this.ship.damageFlash*(1-this.ship.integrity*.5),this.accent),this.engine.render(s,this.elapsed)};debug(){return{distance:+this.ship.distance.toFixed(1),routeLength:+this.world.route.length.toFixed(1),offset:[+this.ship.offset.x.toFixed(1),+this.ship.offset.y.toFixed(1)],speed:+this.ship.speed.toFixed(1),barrier:this.ship.barrier===1/0?"none":+this.ship.barrier.toFixed(1),integrity:+this.ship.integrity.toFixed(2),phase:this.director.phase,sector:this.director.currentSectorId,objective:this.director.objectiveTitle,hostiles:this.combat.aliveCount,shardsInFlight:this.pickups.activeCount,particles:this.particles.count,tier:this.engine.tier.name,music:this.audio.musicState,dilation:+this.dilation.toFixed(2),chain:this.chain,collected:this.state.collected,achievements:this.state.achievements.slice(),nodes:this.world.sectors.map(t=>({id:t.def.id,state:t.state,hp:+t.hp.toFixed(1)}))}}goto(t){this.warpTo(t)}restart(){this.restartRun()}forceDossier(){this.director.skipToDossier(this.ship)}dispose(){cancelAnimationFrame(this.rafId),this.input.dispose(),this.world.dispose(),this.ship.dispose(),this.combat.dispose(),this.pickups.dispose(),this.particles.dispose(),this.impacts.dispose(),this.speedLines.dispose(),this.audio.dispose(),this.engine.dispose()}}const qi=Object.freeze(Object.defineProperty({__proto__:null,App:Gi},Symbol.toStringTag,{value:"Module"}));export{Zt as F,yt as P,qi as m};
