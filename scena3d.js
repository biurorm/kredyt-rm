(()=>{var we=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var _u=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function wn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function Qu(i,t){return(i%t+t)%t}function wa(i,t,e){return(1-e)*i+e*t}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Nh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=Nr("canvas");return i.style.display="block",i}function ws(i){i in pc||(pc[i]=!0,console.warn(i))}function tf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ef(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ca(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let o=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Va(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function mf(i,t,e,n,s,r,a,o){let l;if(t.side===Ce?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hn,o),l===null)return null;hr.copy(o),hr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:i}}function ur(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ar),i.getVertexPosition(l,or),i.getVertexPosition(c,lr);let h=mf(i,t,e,n,ar,or,lr,Pc);if(h){let u=new A;kn.getBarycoord(Pc,ar,or,lr,u),s&&(h.uv=kn.getInterpolatedAttribute(s,o,l,c,u,new et)),r&&(h.uv1=kn.getInterpolatedAttribute(r,o,l,c,u,new et)),a&&(h.normal=kn.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new A,materialIndex:0};kn.getNormal(ar,or,lr,f.normal),h.face=f,h.barycoord=u}return h}function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pe(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function gf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}function Bh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mf(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function nm(i,t,e,n,s,r,a){let o=new Ut(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?e:t).get(S)),S}function _(T){let S=!1,v=g(T);v===null?d(o,l):v&&v.isColor&&(d(v,1),S=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,S){let v=g(S);v&&(v.isCubeTexture||v.mapping===la)?(h===void 0&&(h=new Ot(new An(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Ki(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ii.copy(S.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(ii)),h.material.toneMapped=Yt.getTransfer(v.colorSpace)!==Qt,(u!==v||f!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ot(new tn(2,2),new xe({name:"BackgroundMaterial",uniforms:Ki(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(v.colorSpace)!==Qt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,S){T.getRGB(dr,Oh(i)),n.buffers.color.setClear(dr.r,dr.g,dr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(o,l)},render:_,addToRenderList:m}}function im(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,R,G,O,H){let $=!1,z=u(O,G,R);r!==z&&(r=z,c(r.object)),$=p(y,O,G,H),$&&g(y,O,G,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(y,R,G,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,R,G){let O=G.wireframe===!0,H=n[y.id];H===void 0&&(H={},n[y.id]=H);let $=H[R.id];$===void 0&&($={},H[R.id]=$);let z=$[O];return z===void 0&&(z=f(l()),$[O]=z),z}function f(y){let R=[],G=[],O=[];for(let H=0;H<e;H++)R[H]=0,G[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,R,G,O){let H=r.attributes,$=R.attributes,z=0,Q=G.getAttributes();for(let W in Q)if(Q[W].location>=0){let ct=H[W],ft=$[W];if(ft===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),ct===void 0||ct.attribute!==ft||ft&&ct.data!==ft.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(y,R,G,O){let H={},$=R.attributes,z=0,Q=G.getAttributes();for(let W in Q)if(Q[W].location>=0){let ct=$[W];ct===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));let ft={};ft.attribute=ct,ct&&ct.data&&(ft.data=ct.data),H[W]=ft,z++}r.attributes=H,r.attributesNum=z,r.index=O}function _(){let y=r.newAttributes;for(let R=0,G=y.length;R<G;R++)y[R]=0}function m(y){d(y,0)}function d(y,R){let G=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;G[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),H[y]!==R&&(i.vertexAttribDivisor(y,R),H[y]=R)}function T(){let y=r.newAttributes,R=r.enabledAttributes;for(let G=0,O=R.length;G<O;G++)R[G]!==y[G]&&(i.disableVertexAttribArray(G),R[G]=0)}function S(y,R,G,O,H,$,z){z===!0?i.vertexAttribIPointer(y,R,G,H,$):i.vertexAttribPointer(y,R,G,O,H,$)}function v(y,R,G,O){_();let H=O.attributes,$=G.getAttributes(),z=R.defaultAttributeValues;for(let Q in $){let W=$[Q];if(W.location>=0){let st=H[Q];if(st===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){let ct=st.normalized,ft=st.itemSize,Dt=t.get(st);if(Dt===void 0)continue;let Tt=Dt.buffer,F=Dt.type,q=Dt.bytesPerElement,ot=F===i.INT||F===i.UNSIGNED_INT||st.gpuType===Ol;if(st.isInterleavedBufferAttribute){let j=st.data,yt=j.stride,bt=st.offset;if(j.isInstancedInterleavedBuffer){for(let It=0;It<W.locationSize;It++)d(W.location+It,j.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let It=0;It<W.locationSize;It++)m(W.location+It);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let It=0;It<W.locationSize;It++)S(W.location+It,ft/W.locationSize,F,ct,yt*q,(bt+ft/W.locationSize*It)*q,ot)}else{if(st.isInstancedBufferAttribute){for(let j=0;j<W.locationSize;j++)d(W.location+j,st.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let j=0;j<W.locationSize;j++)m(W.location+j);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let j=0;j<W.locationSize;j++)S(W.location+j,ft/W.locationSize,F,ct,ft*q,ft/W.locationSize*j*q,ot)}}else if(z!==void 0){let ct=z[Q];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(W.location,ct);break;case 3:i.vertexAttrib3fv(W.location,ct);break;case 4:i.vertexAttrib4fv(W.location,ct);break;default:i.vertexAttrib1fv(W.location,ct)}}}}T()}function N(){P();for(let y in n){let R=n[y];for(let G in R){let O=R[G];for(let H in O)h(O[H].object),delete O[H];delete R[G]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let G in R){let O=R[G];for(let H in O)h(O[H].object),delete O[H];delete R[G]}delete n[y.id]}function I(y){for(let R in n){let G=n[R];if(G[y.id]===void 0)continue;let O=G[y.id];for(let H in O)h(O[H].object),delete O[H];delete G[y.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function sm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function rm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Qe&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let P=I===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==En&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Sn&&!P)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:N,maxSamples:C}}function am(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,S=T*4,v=d.clippingState||null;l.value=v,v=h(g,f,S,p);for(let N=0;N!==S;++N)v[N]=e[N];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=p+_*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,v=p;S!==_;++S,v+=4)a.copy(u[S]).applyMatrix4(T,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function om(i){let t=new WeakMap;function e(a,o){return o===po?a.mapping=Yi:o===mo&&(a.mapping=Zi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===po||o===mo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ko(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function lm(i){let t=[],e=[],n=[],s=i,r=i-ki+1+Dc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ki?l=Dc[a-i+ki-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,T=new Float32Array(_*g*p),S=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let C=0;C<p;C++){let I=C%3*2/3-1,P=C>2?0:-1,b=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];T.set(b,_*g*C),S.set(f,m*g*C);let y=[C,C,C,C,C,C];v.set(y,d*g*C)}let N=new ge;N.setAttribute("position",new Ue(T,_)),N.setAttribute("uv",new Ue(S,m)),N.setAttribute("faceIndex",new Ue(v,d)),t.push(N),s>ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oc(i,t,e){let n=new Ne(i,t,e);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cm(i,t,e){let n=new Float32Array(oi),s=new A(0,1,0);return new xe({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cn,depthTest:!1,depthWrite:!1})}function Bc(){return new xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cn,depthTest:!1,depthWrite:!1})}function zc(){return new xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cn,depthTest:!1,depthWrite:!1})}function Gl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===po||l===mo,h=l===Yi||l===Zi;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Xn(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Xn(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function um(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fm(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let T=p.array;_=p.version;for(let S=0,v=T.length;S<v;S+=3){let N=T[S+0],C=T[S+1],I=T[S+2];f.push(N,C,C,I,I,N)}}else if(g!==void 0){let T=g.array;_=g.version;for(let S=0,v=T.length/3-1;S<v;S+=3){let N=S+0,C=S+1,I=S+2;f.push(N,C,C,I,I,N)}}else return;let m=new(Nh(f)?kr:zr)(f,1);m.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function dm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*_[T];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,N=1;v>t.maxTextureSize&&(N=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*N*4*u),I=new Or(C,v,N,u);I.type=Sn,I.needsUpdate=!0;let P=S*4;for(let y=0;y<u;y++){let R=m[y],G=d[y],O=T[y],H=v*N*4*y;for(let $=0;$<R.count;$++){let z=$*P;p===!0&&(s.fromBufferAttribute(R,$),C[H+z+0]=s.x,C[H+z+1]=s.y,C[H+z+2]=s.z,C[H+z+3]=0),g===!0&&(s.fromBufferAttribute(G,$),C[H+z+4]=s.x,C[H+z+5]=s.y,C[H+z+6]=s.z,C[H+z+7]=0),_===!0&&(s.fromBufferAttribute(O,$),C[H+z+8]=s.x,C[H+z+9]=s.y,C[H+z+10]=s.z,C[H+z+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new et(v,N)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function gm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}function ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ha(i,t){let e=Hc[t];e===void 0&&(e=new Int32Array(t),Hc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Xc.set(n),i.uniformMatrix2fv(this.addr,!1,Xc),ye(e,n)}}function Sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Wc.set(n),i.uniformMatrix3fv(this.addr,!1,Wc),ye(e,n)}}function bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(ve(e,n))return;Gc.set(n),i.uniformMatrix4fv(this.addr,!1,Gc),ye(e,n)}}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function Cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kc.compareFunction=Dh,r=kc):r=zh,e.setTexture2D(t||r,s)}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vh,s)}function Dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hh,s)}function Nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kh,s)}function Fm(i){switch(i){case 5126:return _m;case 35664:return xm;case 35665:return vm;case 35666:return ym;case 35674:return Mm;case 35675:return Sm;case 35676:return bm;case 5124:case 35670:return wm;case 35667:case 35671:return Tm;case 35668:case 35672:return Em;case 35669:case 35673:return Am;case 5125:return Cm;case 36294:return Rm;case 36295:return Im;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Nm}}function Om(i,t){i.uniform1fv(this.addr,t)}function Bm(i,t){let e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function zm(i,t){let e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function km(i,t){let e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function Vm(i,t){let e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hm(i,t){let e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gm(i,t){let e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wm(i,t){i.uniform1iv(this.addr,t)}function Xm(i,t){i.uniform2iv(this.addr,t)}function qm(i,t){i.uniform3iv(this.addr,t)}function Ym(i,t){i.uniform4iv(this.addr,t)}function Zm(i,t){i.uniform1uiv(this.addr,t)}function $m(i,t){i.uniform2uiv(this.addr,t)}function Jm(i,t){i.uniform3uiv(this.addr,t)}function Km(i,t){i.uniform4uiv(this.addr,t)}function Qm(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||zh,r[a])}function jm(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vh,r[a])}function t0(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hh,r[a])}function e0(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);ve(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kh,r[a])}function n0(i){switch(i){case 5126:return Om;case 35664:return Bm;case 35665:return zm;case 35666:return km;case 35674:return Vm;case 35675:return Hm;case 35676:return Gm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return Zm;case 36294:return $m;case 36295:return Jm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return e0}}function qc(i,t){i.seq.push(t),i.map[t.id]=t}function i0(i,t,e){let n=i.name,s=n.length;for(Ja.lastIndex=0;;){let r=Ja.exec(n),a=Ja.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qc(e,c===void 0?new Qo(o,i,t):new jo(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new tl(o),qc(e,u)),e=u}}}function Yc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function a0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function o0(i){Yt._getMatrix(Zc,Yt.workingColorSpace,i);let t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $c(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+a0(i.getShaderSource(t),a)}else return s}function l0(i,t){let e=o0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c0(i,t){let e;switch(t){case Ll:e="Linear";break;case Ul:e="Reinhard";break;case Dl:e="Cineon";break;case vi:e="ACESFilmic";break;case Nl:e="AgX";break;case Fl:e="Neutral";break;case ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function h0(){Yt.getLuminanceCoefficients(mr);let i=mr.x.toFixed(4),t=mr.y.toFixed(4),e=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function f0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ts(i){return i!==""}function Jc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function el(i){return i.replace(p0,g0)}function g0(i,t){let e=Wt[t];if(e===void 0){let n=m0.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return el(e)}function Qc(i){return i.replace(_0,x0)}function x0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function v0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function y0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case Zi:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zi&&(t="ENVMAP_MODE_REFRACTION"),t}function S0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mh:t="ENVMAP_BLENDING_MULTIPLY";break;case Bu:t="ENVMAP_BLENDING_MIX";break;case zu:t="ENVMAP_BLENDING_ADD";break}return t}function b0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function w0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=v0(e),c=y0(e),h=M0(e),u=S0(e),f=b0(e),p=u0(e),g=f0(r),_=s.createProgram(),m,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),d.length>0&&(d+=`
`)):(m=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),d=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?c0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,l0("linearToOutputTexel",e.outputColorSpace),h0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),a=el(a),a=Jc(a,e),a=Kc(a,e),o=el(o),o=Jc(o,e),o=Kc(o,e),a=Qc(a),o=Qc(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=T+m+a,v=T+d+o,N=Yc(s,s.VERTEX_SHADER,S),C=Yc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,N),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(R){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(N).trim(),H=s.getShaderInfoLog(C).trim(),$=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,N,C);else{let Q=$c(s,N,"vertex"),W=$c(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+Q+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(O===""||H==="")&&(z=!1);z&&(R.diagnostics={runnable:$,programLog:G,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:d}})}s.deleteShader(N),s.deleteShader(C),P=new Xi(s,_),b=d0(s,_)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,s0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=C,this}function E0(i,t,e,n,s,r,a){let o=new Br,l=new nl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,G,O){let H=G.fog,$=O.geometry,z=b.isMeshStandardMaterial?G.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),W=Q&&Q.mapping===la?Q.image.height:null,st=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ft=ct!==void 0?ct.length:0,Dt=0;$.morphAttributes.position!==void 0&&(Dt=1),$.morphAttributes.normal!==void 0&&(Dt=2),$.morphAttributes.color!==void 0&&(Dt=3);let Tt,F,q,ot;if(st){let te=an[st];Tt=te.vertexShader,F=te.fragmentShader}else Tt=b.vertexShader,F=b.fragmentShader,l.update(b),q=l.getVertexShaderID(b),ot=l.getFragmentShaderID(b);let j=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),bt=O.isInstancedMesh===!0,It=O.isBatchedMesh===!0,Lt=!!b.map,J=!!b.matcap,nt=!!Q,E=!!b.aoMap,Rt=!!b.lightMap,it=!!b.bumpMap,vt=!!b.normalMap,lt=!!b.displacementMap,Nt=!!b.emissiveMap,_t=!!b.metalnessMap,w=!!b.roughnessMap,x=b.anisotropy>0,B=b.clearcoat>0,Y=b.dispersion>0,tt=b.iridescence>0,Z=b.sheen>0,wt=b.transmission>0,ut=x&&!!b.anisotropyMap,xt=B&&!!b.clearcoatMap,qt=B&&!!b.clearcoatNormalMap,rt=B&&!!b.clearcoatRoughnessMap,Mt=tt&&!!b.iridescenceMap,Ft=tt&&!!b.iridescenceThicknessMap,Bt=Z&&!!b.sheenColorMap,St=Z&&!!b.sheenRoughnessMap,Zt=!!b.specularMap,Gt=!!b.specularColorMap,se=!!b.specularIntensityMap,L=wt&&!!b.transmissionMap,dt=wt&&!!b.thicknessMap,X=!!b.gradientMap,K=!!b.alphaMap,gt=b.alphaTest>0,pt=!!b.alphaHash,kt=!!b.extensions,de=Vn;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(de=i.toneMapping);let be={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:Tt,fragmentShader:F,defines:b.defines,customVertexShaderID:q,customFragmentShaderID:ot,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:It,batchingColor:It&&O._colorsTexture!==null,instancing:bt,instancingColor:bt&&O.instanceColor!==null,instancingMorph:bt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:is,alphaToCoverage:!!b.alphaToCoverage,map:Lt,matcap:J,envMap:nt,envMapMode:nt&&Q.mapping,envMapCubeUVHeight:W,aoMap:E,lightMap:Rt,bumpMap:it,normalMap:vt,displacementMap:f&&lt,emissiveMap:Nt,normalMapObjectSpace:vt&&b.normalMapType===Wu,normalMapTangentSpace:vt&&b.normalMapType===Uh,metalnessMap:_t,roughnessMap:w,anisotropy:x,anisotropyMap:ut,clearcoat:B,clearcoatMap:xt,clearcoatNormalMap:qt,clearcoatRoughnessMap:rt,dispersion:Y,iridescence:tt,iridescenceMap:Mt,iridescenceThicknessMap:Ft,sheen:Z,sheenColorMap:Bt,sheenRoughnessMap:St,specularMap:Zt,specularColorMap:Gt,specularIntensityMap:se,transmission:wt,transmissionMap:L,thicknessMap:dt,gradientMap:X,opaque:b.transparent===!1&&b.blending===Hi&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:gt,alphaHash:pt,combine:b.combine,mapUv:Lt&&_(b.map.channel),aoMapUv:E&&_(b.aoMap.channel),lightMapUv:Rt&&_(b.lightMap.channel),bumpMapUv:it&&_(b.bumpMap.channel),normalMapUv:vt&&_(b.normalMap.channel),displacementMapUv:lt&&_(b.displacementMap.channel),emissiveMapUv:Nt&&_(b.emissiveMap.channel),metalnessMapUv:_t&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:ut&&_(b.anisotropyMap.channel),clearcoatMapUv:xt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:St&&_(b.sheenRoughnessMap.channel),specularMapUv:Zt&&_(b.specularMap.channel),specularColorMapUv:Gt&&_(b.specularColorMap.channel),specularIntensityMapUv:se&&_(b.specularIntensityMap.channel),transmissionMapUv:L&&_(b.transmissionMap.channel),thicknessMapUv:dt&&_(b.thicknessMap.channel),alphaMapUv:K&&_(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(vt||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(Lt||K),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Lt&&b.map.isVideoTexture===!0&&Yt.getTransfer(b.map.colorSpace)===Qt,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(b.emissiveMap.colorSpace)===Qt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===Ce,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:kt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&b.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function d(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(T(y,b),S(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function T(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let y=g[b.type],R;if(y){let G=an[y];R=$n.clone(G.uniforms)}else R=b.uniforms;return R}function N(b,y){let R;for(let G=0,O=h.length;G<O;G++){let H=h[G];if(H.cacheKey===y){R=H,++R.usedTimes;break}}return R===void 0&&(R=new w0(i,y,b,r),h.push(R)),R}function C(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:N,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:P}}function A0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function eh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,g,_,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function o(u,f,p,g,_,m){let d=a(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,_,m){let d=a(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||C0),n.length>1&&n.sort(f||th),s.length>1&&s.sort(f||th)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function R0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new eh,i.set(n,[a])):s>=r.length?(a=new eh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function I0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Ut};break;case"SpotLight":e={position:new A,direction:new A,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function P0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function U0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function D0(i){let t=new I0,e=P0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let s=new A,r=new ae,a=new ae;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,T=0,S=0,v=0,N=0,C=0,I=0;c.sort(U0);for(let b=0,y=c.length;b<y;b++){let R=c[b],G=R.color,O=R.intensity,H=R.distance,$=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*O,u+=G.g*O,f+=G.b*O;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],O);I++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,W=e.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=R.shadow.matrix,T++}n.directional[p]=z,p++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(G).multiplyScalar(O),z.distance=H,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[_]=z;let Q=R.shadow;if(R.map&&(n.spotLightMap[N]=R.map,N++,Q.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[_]=Q.matrix,R.castShadow){let W=e.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=$,v++}_++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(G).multiplyScalar(O),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let Q=R.shadow,W=e.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=z,g++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(O),z.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[d]=z,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==v||P.numSpotMaps!==N||P.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+N-C,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=v,P.numSpotMaps=N,P.numLightProbes=I,n.version=L0++)}function l(c,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){let S=c[d];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function nh(i){let t=new D0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function N0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new nh(i),t.set(s,[o])):r>=a.length?(o=new nh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function B0(i,t,e){let n=new Ls,s=new et,r=new et,a=new ne,o=new sl({depthPacking:Gu}),l=new rl,c={},h=e.maxTextureSize,u={[Hn]:Ce,[Ce]:Hn,[Ke]:Ke},f=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:F0,fragmentShader:O0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yh;let d=this.type;this.render=function(C,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),G=i.state;G.setBlending(cn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=d!==yn&&this.type===yn,H=d===yn&&this.type!==yn;for(let $=0,z=C.length;$<z;$++){let Q=C[$],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let st=W.getFrameExtents();if(s.multiply(st),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,W.mapSize.y=r.y)),W.map===null||O===!0||H===!0){let ft=this.type!==yn?{minFilter:je,magFilter:je}:{};W.map!==null&&W.map.dispose(),W.map=new Ne(s.x,s.y,ft),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ct=W.getViewportCount();for(let ft=0;ft<ct;ft++){let Dt=W.getViewport(ft);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),G.viewport(a),W.updateMatrices(Q,ft),n=W.getFrustum(),v(I,P,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===yn&&T(W,P),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,R)};function T(C,I){let P=t.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ne(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,P,f,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,P,p,_,null)}function S(C,I,P,b){let y=null,R=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)y=R;else if(y=P.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let G=y.uuid,O=I.uuid,H=c[G];H===void 0&&(H={},c[G]=H);let $=H[O];$===void 0&&($=y.clone(),H[O]=$,I.addEventListener("dispose",N)),y=$}if(y.visible=I.visible,y.wireframe=I.wireframe,b===yn?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let G=i.properties.get(y);G.light=P}return y}function v(C,I,P,b,y){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===yn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let O=t.update(C),H=C.material;if(Array.isArray(H)){let $=O.groups;for(let z=0,Q=$.length;z<Q;z++){let W=$[z],st=H[W.materialIndex];if(st&&st.visible){let ct=S(C,st,b,y);C.onBeforeShadow(i,C,I,P,O,ct,W),i.renderBufferDirect(P,null,O,ct,C,W),C.onAfterShadow(i,C,I,P,O,ct,W)}}}else if(H.visible){let $=S(C,H,b,y);C.onBeforeShadow(i,C,I,P,O,$,null),i.renderBufferDirect(P,null,O,$,C,null),C.onAfterShadow(i,C,I,P,O,$,null)}}let G=C.children;for(let O=0,H=G.length;O<H;O++)v(G[O],I,P,b,y)}function N(C){C.target.removeEventListener("dispose",N);for(let P in c){let b=c[P],y=C.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}function k0(i,t){function e(){let L=!1,dt=new ne,X=null,K=new ne(0,0,0,0);return{setMask:function(gt){X!==gt&&!L&&(i.colorMask(gt,gt,gt,gt),X=gt)},setLocked:function(gt){L=gt},setClear:function(gt,pt,kt,de,be){be===!0&&(gt*=de,pt*=de,kt*=de),dt.set(gt,pt,kt,de),K.equals(dt)===!1&&(i.clearColor(gt,pt,kt,de),K.copy(dt))},reset:function(){L=!1,X=null,K.set(-1,0,0,0)}}}function n(){let L=!1,dt=!1,X=null,K=null,gt=null;return{setReversed:function(pt){if(dt!==pt){let kt=t.get("EXT_clip_control");dt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let de=gt;gt=null,this.setClear(de)}dt=pt},getReversed:function(){return dt},setTest:function(pt){pt?j(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(pt){X!==pt&&!L&&(i.depthMask(pt),X=pt)},setFunc:function(pt){if(dt&&(pt=z0[pt]),K!==pt){switch(pt){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=pt}},setLocked:function(pt){L=pt},setClear:function(pt){gt!==pt&&(dt&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){L=!1,X=null,K=null,gt=null,dt=!1}}}function s(){let L=!1,dt=null,X=null,K=null,gt=null,pt=null,kt=null,de=null,be=null;return{setTest:function(te){L||(te?j(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(te){dt!==te&&!L&&(i.stencilMask(te),dt=te)},setFunc:function(te,qe,dn){(X!==te||K!==qe||gt!==dn)&&(i.stencilFunc(te,qe,dn),X=te,K=qe,gt=dn)},setOp:function(te,qe,dn){(pt!==te||kt!==qe||de!==dn)&&(i.stencilOp(te,qe,dn),pt=te,kt=qe,de=dn)},setLocked:function(te){L=te},setClear:function(te){be!==te&&(i.clearStencil(te),be=te)},reset:function(){L=!1,dt=null,X=null,K=null,gt=null,pt=null,kt=null,de=null,be=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,T=null,S=null,v=null,N=null,C=null,I=new Ut(0,0,0),P=0,b=!1,y=null,R=null,G=null,O=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Q>=2);let st=null,ct={},ft=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Tt=new ne().fromArray(ft),F=new ne().fromArray(Dt);function q(L,dt,X,K){let gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(L,pt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<X;kt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(dt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}let ot={};ot[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(qi),it(!1),vt(ac),j(i.CULL_FACE),E(cn);function j(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function yt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function bt(L,dt){return u[L]!==dt?(i.bindFramebuffer(L,dt),u[L]=dt,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function It(L,dt){let X=p,K=!1;if(L){X=f.get(dt),X===void 0&&(X=[],f.set(dt,X));let gt=L.textures;if(X.length!==gt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,kt=gt.length;pt<kt;pt++)X[pt]=i.COLOR_ATTACHMENT0+pt;X.length=gt.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function Lt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let J={[ai]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};J[bu]=i.MIN,J[wu]=i.MAX;let nt={[Tu]:i.ZERO,[Eu]:i.ONE,[Au]:i.SRC_COLOR,[so]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[ro]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function E(L,dt,X,K,gt,pt,kt,de,be,te){if(L===cn){_===!0&&(yt(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),L!==yu){if(L!==m||te!==b){if((d!==ai||v!==ai)&&(i.blendEquation(i.FUNC_ADD),d=ai,v=ai),te)switch(L){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lr:i.blendFunc(i.ONE,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,S=null,N=null,C=null,I.set(0,0,0),P=0,m=L,b=te}return}gt=gt||dt,pt=pt||X,kt=kt||K,(dt!==d||gt!==v)&&(i.blendEquationSeparate(J[dt],J[gt]),d=dt,v=gt),(X!==T||K!==S||pt!==N||kt!==C)&&(i.blendFuncSeparate(nt[X],nt[K],nt[pt],nt[kt]),T=X,S=K,N=pt,C=kt),(de.equals(I)===!1||be!==P)&&(i.blendColor(de.r,de.g,de.b,be),I.copy(de),P=be),m=L,b=!1}function Rt(L,dt){L.side===Ke?yt(i.CULL_FACE):j(i.CULL_FACE);let X=L.side===Ce;dt&&(X=!X),it(X),L.blending===Hi&&L.transparent===!1?E(cn):E(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let K=L.stencilWrite;o.setTest(K),K&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function vt(L){L!==xu?(j(i.CULL_FACE),L!==R&&(L===ac?i.cullFace(i.BACK):L===vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),R=L}function lt(L){L!==G&&(z&&i.lineWidth(L),G=L)}function Nt(L,dt,X){L?(j(i.POLYGON_OFFSET_FILL),(O!==dt||H!==X)&&(i.polygonOffset(dt,X),O=dt,H=X)):yt(i.POLYGON_OFFSET_FILL)}function _t(L){L?j(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function w(L){L===void 0&&(L=i.TEXTURE0+$-1),st!==L&&(i.activeTexture(L),st=L)}function x(L,dt,X){X===void 0&&(st===null?X=i.TEXTURE0+$-1:X=st);let K=ct[X];K===void 0&&(K={type:void 0,texture:void 0},ct[X]=K),(K.type!==L||K.texture!==dt)&&(st!==X&&(i.activeTexture(X),st=X),i.bindTexture(L,dt||ot[L]),K.type=L,K.texture=dt)}function B(){let L=ct[st];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Bt(L){Tt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Tt.copy(L))}function St(L){F.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),F.copy(L))}function Zt(L,dt){let X=c.get(dt);X===void 0&&(X=new WeakMap,c.set(dt,X));let K=X.get(L);K===void 0&&(K=i.getUniformBlockIndex(dt,L.name),X.set(L,K))}function Gt(L,dt){let K=c.get(dt).get(L);l.get(dt)!==K&&(i.uniformBlockBinding(dt,K,L.__bindingPointIndex),l.set(dt,K))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,ct={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,T=null,S=null,v=null,N=null,C=null,I=new Ut(0,0,0),P=0,b=!1,y=null,R=null,G=null,O=null,H=null,Tt.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:yt,bindFramebuffer:bt,drawBuffers:It,useProgram:Lt,setBlending:E,setMaterial:Rt,setFlipSided:it,setCullFace:vt,setLineWidth:lt,setPolygonOffset:Nt,setScissorTest:_t,activeTexture:w,bindTexture:x,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:tt,texImage2D:Mt,texImage3D:Ft,updateUBOMapping:Zt,uniformBlockBinding:Gt,texStorage2D:qt,texStorage3D:rt,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:xt,scissor:Bt,viewport:St,reset:se}}function ih(i,t,e,n){let s=V0(n);switch(e){case Eh:return i*t;case Ch:return i*t;case Rh:return i*t*2;case Ih:return i*t/s.components*s.byteLength;case kl:return i*t/s.components*s.byteLength;case Ph:return i*t*2/s.components*s.byteLength;case Vl:return i*t*2/s.components*s.byteLength;case Ah:return i*t*3/s.components*s.byteLength;case Qe:return i*t*4/s.components*s.byteLength;case Hl:return i*t*4/s.components*s.byteLength;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case Mo:return Math.max(i,16)*Math.max(t,8)/4;case xo:case yo:return Math.max(i,8)*Math.max(t,8)/2;case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pr:case zo:case ko:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lh:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ho:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V0(i){switch(i){case En:case bh:return{byteLength:1,components:1};case Is:case wh:case nn:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case hi:case Ol:case Sn:return{byteLength:4,components:1};case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function H0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):Nr("canvas")}function _(w,x,B){let Y=1,tt=_t(w);if((tt.width>B||tt.height>B)&&(Y=B/Math.max(tt.width,tt.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Z=Math.floor(Y*tt.width),wt=Math.floor(Y*tt.height);u===void 0&&(u=g(Z,wt));let ut=x?g(Z,wt):u;return ut.width=Z,ut.height=wt,ut.getContext("2d").drawImage(w,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+wt+")."),ut}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,x,B,Y,tt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=x;if(x===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),x===i.RGBA){let wt=tt?ca:Yt.getTransfer(Y);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=wt===Qt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(w,x){let B;return w?x===null||x===hi||x===$i?B=i.DEPTH24_STENCIL8:x===Sn?B=i.DEPTH32F_STENCIL8:x===Is&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===hi||x===$i?B=i.DEPTH_COMPONENT24:x===Sn?B=i.DEPTH_COMPONENT32F:x===Is&&(B=i.DEPTH_COMPONENT16),B}function N(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==je&&w.minFilter!==ln?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function C(w){let x=w.target;x.removeEventListener("dispose",C),P(x),x.isVideoTexture&&h.delete(x)}function I(w){let x=w.target;x.removeEventListener("dispose",I),y(x)}function P(w){let x=n.get(w);if(x.__webglInit===void 0)return;let B=w.source,Y=f.get(B);if(Y){let tt=Y[x.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(w),Object.keys(Y).length===0&&f.delete(B)}n.remove(w)}function b(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let B=w.source,Y=f.get(B);delete Y[x.__cacheKey],a.memory.textures--}function y(w){let x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let tt=0;tt<x.__webglFramebuffer[Y].length;tt++)i.deleteFramebuffer(x.__webglFramebuffer[Y][tt]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=w.textures;for(let Y=0,tt=B.length;Y<tt;Y++){let Z=n.get(B[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[Y])}n.remove(w)}let R=0;function G(){R=0}function O(){let w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function H(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function $(w,x){let B=n.get(w);if(w.isVideoTexture&&lt(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(B,w,x);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function z(w,x){let B=n.get(w);if(w.version>0&&B.__version!==w.version){F(B,w,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Q(w,x){let B=n.get(w);if(w.version>0&&B.__version!==w.version){F(B,w,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function W(w,x){let B=n.get(w);if(w.version>0&&B.__version!==w.version){q(B,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let st={[go]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},ct={[je]:i.NEAREST,[Vu]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},ft={[Xu]:i.NEVER,[Ku]:i.ALWAYS,[qu]:i.LESS,[Dh]:i.LEQUAL,[Yu]:i.EQUAL,[Ju]:i.GEQUAL,[Zu]:i.GREATER,[$u]:i.NOTEQUAL};function Dt(w,x){if(x.type===Sn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ln||x.magFilter===Ma||x.magFilter===$s||x.magFilter===ci||x.minFilter===ln||x.minFilter===Ma||x.minFilter===$s||x.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,st[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,st[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,st[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ct[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ft[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===je||x.minFilter!==$s&&x.minFilter!==ci||x.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Tt(w,x){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",C));let Y=x.source,tt=f.get(Y);tt===void 0&&(tt={},f.set(Y,tt));let Z=H(x);if(Z!==w.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),tt[Z].usedTimes++;let wt=tt[w.__cacheKey];wt!==void 0&&(tt[w.__cacheKey].usedTimes--,wt.usedTimes===0&&b(x)),w.__cacheKey=Z,w.__webglTexture=tt[Z].texture}return B}function F(w,x,B){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let tt=Tt(w,x),Z=x.source;e.bindTexture(Y,w.__webglTexture,i.TEXTURE0+B);let wt=n.get(Z);if(Z.version!==wt.__version||tt===!0){e.activeTexture(i.TEXTURE0+B);let ut=Yt.getPrimaries(Yt.workingColorSpace),xt=x.colorSpace===zn?null:Yt.getPrimaries(x.colorSpace),qt=x.colorSpace===zn||ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let rt=_(x.image,!1,s.maxTextureSize);rt=Nt(x,rt);let Mt=r.convert(x.format,x.colorSpace),Ft=r.convert(x.type),Bt=S(x.internalFormat,Mt,Ft,x.colorSpace,x.isVideoTexture);Dt(Y,x);let St,Zt=x.mipmaps,Gt=x.isVideoTexture!==!0,se=wt.__version===void 0||tt===!0,L=Z.dataReady,dt=N(x,rt);if(x.isDepthTexture)Bt=v(x.format===Ji,x.type),se&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Bt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,rt.width,rt.height,0,Mt,Ft,null));else if(x.isDataTexture)if(Zt.length>0){Gt&&se&&e.texStorage2D(i.TEXTURE_2D,dt,Bt,Zt[0].width,Zt[0].height);for(let X=0,K=Zt.length;X<K;X++)St=Zt[X],Gt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,St.width,St.height,Mt,Ft,St.data):e.texImage2D(i.TEXTURE_2D,X,Bt,St.width,St.height,0,Mt,Ft,St.data);x.generateMipmaps=!1}else Gt?(se&&e.texStorage2D(i.TEXTURE_2D,dt,Bt,rt.width,rt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,Mt,Ft,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,rt.width,rt.height,0,Mt,Ft,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Gt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Bt,Zt[0].width,Zt[0].height,rt.depth);for(let X=0,K=Zt.length;X<K;X++)if(St=Zt[X],x.format!==Qe)if(Mt!==null)if(Gt){if(L)if(x.layerUpdates.size>0){let gt=ih(St.width,St.height,x.format,x.type);for(let pt of x.layerUpdates){let kt=St.data.subarray(pt*gt/St.data.BYTES_PER_ELEMENT,(pt+1)*gt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,pt,St.width,St.height,1,Mt,kt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,St.width,St.height,rt.depth,Mt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Bt,St.width,St.height,rt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,St.width,St.height,rt.depth,Mt,Ft,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Bt,St.width,St.height,rt.depth,0,Mt,Ft,St.data)}else{Gt&&se&&e.texStorage2D(i.TEXTURE_2D,dt,Bt,Zt[0].width,Zt[0].height);for(let X=0,K=Zt.length;X<K;X++)St=Zt[X],x.format!==Qe?Mt!==null?Gt?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,St.width,St.height,Mt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Bt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,St.width,St.height,Mt,Ft,St.data):e.texImage2D(i.TEXTURE_2D,X,Bt,St.width,St.height,0,Mt,Ft,St.data)}else if(x.isDataArrayTexture)if(Gt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Bt,rt.width,rt.height,rt.depth),L)if(x.layerUpdates.size>0){let X=ih(rt.width,rt.height,x.format,x.type);for(let K of x.layerUpdates){let gt=rt.data.subarray(K*X/rt.data.BYTES_PER_ELEMENT,(K+1)*X/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,rt.width,rt.height,1,Mt,Ft,gt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Ft,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,rt.width,rt.height,rt.depth,0,Mt,Ft,rt.data);else if(x.isData3DTexture)Gt?(se&&e.texStorage3D(i.TEXTURE_3D,dt,Bt,rt.width,rt.height,rt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Ft,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,rt.width,rt.height,rt.depth,0,Mt,Ft,rt.data);else if(x.isFramebufferTexture){if(se)if(Gt)e.texStorage2D(i.TEXTURE_2D,dt,Bt,rt.width,rt.height);else{let X=rt.width,K=rt.height;for(let gt=0;gt<dt;gt++)e.texImage2D(i.TEXTURE_2D,gt,Bt,X,K,0,Mt,Ft,null),X>>=1,K>>=1}}else if(Zt.length>0){if(Gt&&se){let X=_t(Zt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Bt,X.width,X.height)}for(let X=0,K=Zt.length;X<K;X++)St=Zt[X],Gt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Mt,Ft,St):e.texImage2D(i.TEXTURE_2D,X,Bt,Mt,Ft,St);x.generateMipmaps=!1}else if(Gt){if(se){let X=_t(rt);e.texStorage2D(i.TEXTURE_2D,dt,Bt,X.width,X.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ft,rt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Mt,Ft,rt);m(x)&&d(Y),wt.__version=Z.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function q(w,x,B){if(x.image.length!==6)return;let Y=Tt(w,x),tt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let Z=n.get(tt);if(tt.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+B);let wt=Yt.getPrimaries(Yt.workingColorSpace),ut=x.colorSpace===zn?null:Yt.getPrimaries(x.colorSpace),xt=x.colorSpace===zn||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let qt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,Mt=[];for(let K=0;K<6;K++)!qt&&!rt?Mt[K]=_(x.image[K],!0,s.maxCubemapSize):Mt[K]=rt?x.image[K].image:x.image[K],Mt[K]=Nt(x,Mt[K]);let Ft=Mt[0],Bt=r.convert(x.format,x.colorSpace),St=r.convert(x.type),Zt=S(x.internalFormat,Bt,St,x.colorSpace),Gt=x.isVideoTexture!==!0,se=Z.__version===void 0||Y===!0,L=tt.dataReady,dt=N(x,Ft);Dt(i.TEXTURE_CUBE_MAP,x);let X;if(qt){Gt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Zt,Ft.width,Ft.height);for(let K=0;K<6;K++){X=Mt[K].mipmaps;for(let gt=0;gt<X.length;gt++){let pt=X[gt];x.format!==Qe?Bt!==null?Gt?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,0,0,pt.width,pt.height,Bt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,Zt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,0,0,pt.width,pt.height,Bt,St,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,Zt,pt.width,pt.height,0,Bt,St,pt.data)}}}else{if(X=x.mipmaps,Gt&&se){X.length>0&&dt++;let K=_t(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Zt,K.width,K.height)}for(let K=0;K<6;K++)if(rt){Gt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Mt[K].width,Mt[K].height,Bt,St,Mt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Zt,Mt[K].width,Mt[K].height,0,Bt,St,Mt[K].data);for(let gt=0;gt<X.length;gt++){let kt=X[gt].image[K].image;Gt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,0,0,kt.width,kt.height,Bt,St,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,Zt,kt.width,kt.height,0,Bt,St,kt.data)}}else{Gt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Bt,St,Mt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Zt,Bt,St,Mt[K]);for(let gt=0;gt<X.length;gt++){let pt=X[gt];Gt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,0,0,Bt,St,pt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,Zt,Bt,St,pt.image[K])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),Z.__version=tt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ot(w,x,B,Y,tt,Z){let wt=r.convert(B.format,B.colorSpace),ut=r.convert(B.type),xt=S(B.internalFormat,wt,ut,B.colorSpace),qt=n.get(x),rt=n.get(B);if(rt.__renderTarget=x,!qt.__hasExternalTextures){let Mt=Math.max(1,x.width>>Z),Ft=Math.max(1,x.height>>Z);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,xt,Mt,Ft,x.depth,0,wt,ut,null):e.texImage2D(tt,Z,xt,Mt,Ft,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),vt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,tt,rt.__webglTexture,0,it(x)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,tt,rt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(w,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let Y=x.depthTexture,tt=Y&&Y.isDepthTexture?Y.type:null,Z=v(x.stencilBuffer,tt),wt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=it(x);vt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Z,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,w)}else{let Y=x.textures;for(let tt=0;tt<Y.length;tt++){let Z=Y[tt],wt=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),xt=S(Z.internalFormat,wt,ut,Z.colorSpace),qt=it(x);B&&vt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,xt,x.width,x.height):vt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,xt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,xt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);let tt=Y.__webglTexture,Z=it(x);if(x.depthTexture.format===Gi)vt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(x.depthTexture.format===Ji)vt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function bt(w){let x=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let tt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",tt)};Y.addEventListener("dispose",tt),x.__depthDisposeCallback=tt}x.__boundDepthTexture=Y}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");yt(x.__webglFramebuffer,w)}else if(B){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),j(x.__webglDepthbuffer[Y],w,!1);else{let tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),j(x.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(w,x,B){let Y=n.get(w);x!==void 0&&ot(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&bt(w)}function Lt(w){let x=w.texture,B=n.get(w),Y=n.get(x);w.addEventListener("dispose",I);let tt=w.textures,Z=w.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[ut]=[];for(let xt=0;xt<x.mipmaps.length;xt++)B.__webglFramebuffer[ut][xt]=i.createFramebuffer()}else B.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let ut=0;ut<x.mipmaps.length;ut++)B.__webglFramebuffer[ut]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,xt=tt.length;ut<xt;ut++){let qt=n.get(tt[ut]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&vt(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){let xt=tt[ut];B.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ut]);let qt=r.convert(xt.format,xt.colorSpace),rt=r.convert(xt.type),Mt=S(xt.internalFormat,qt,rt,xt.colorSpace,w.isXRRenderTarget===!0),Ft=it(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,B.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),j(B.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,x);for(let ut=0;ut<6;ut++)if(x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)ot(B.__webglFramebuffer[ut][xt],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else ot(B.__webglFramebuffer[ut],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(x)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,xt=tt.length;ut<xt;ut++){let qt=tt[ut],rt=n.get(qt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Dt(i.TEXTURE_2D,qt),ot(B.__webglFramebuffer,w,qt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(qt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ut=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Y.__webglTexture),Dt(ut,x),x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)ot(B.__webglFramebuffer[xt],w,x,i.COLOR_ATTACHMENT0,ut,xt);else ot(B.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,ut,0);m(x)&&d(ut),e.unbindTexture()}w.depthBuffer&&bt(w)}function J(w){let x=w.textures;for(let B=0,Y=x.length;B<Y;B++){let tt=x[B];if(m(tt)){let Z=T(w),wt=n.get(tt).__webglTexture;e.bindTexture(Z,wt),d(Z),e.unbindTexture()}}}let nt=[],E=[];function Rt(w){if(w.samples>0){if(vt(w)===!1){let x=w.textures,B=w.width,Y=w.height,tt=i.COLOR_BUFFER_BIT,Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(w),ut=x.length>1;if(ut)for(let xt=0;xt<x.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let xt=0;xt<x.length;xt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let qt=n.get(x[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,tt,i.NEAREST),l===!0&&(nt.length=0,E.length=0,nt.push(i.COLOR_ATTACHMENT0+xt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(nt.push(Z),E.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let xt=0;xt<x.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let qt=n.get(x[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function it(w){return Math.min(s.maxSamples,w.samples)}function vt(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function lt(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Nt(w,x){let B=w.colorSpace,Y=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==is&&B!==zn&&(Yt.getTransfer(B)===Qt?(Y!==Qe||tt!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function _t(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=z,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=It,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=vt}function G0(i,t){function e(n,s=zn){let r,a=Yt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.BYTE;if(n===wh)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===Eh)return i.ALPHA;if(n===Ah)return i.RGB;if(n===Qe)return i.RGBA;if(n===Ch)return i.LUMINANCE;if(n===Rh)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Ih)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===Ph)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===Ar||n===Cr||n===Rr||n===Ir)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===vo||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===bo||n===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===bo)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===To||n===Eo||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Uo||n===Do||n===No||n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Co)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ro)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pr||n===zo||n===ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pr)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lh||n===Vo||n===Ho||n===Go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Z0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Oh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,T,S,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,T,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ce&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ce&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=t.get(d),S=T.envMap,v=T.envMapRotation;S&&(m.envMap.value=S,si.copy(v),si.x*=-1,si.y*=-1,si.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),m.envMapRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(si)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,T,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ce&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let T=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let v=S.program;n.uniformBlockBinding(T,v)}function c(T,S){let v=s[T.id];v===void 0&&(g(T),v=h(T),s[T.id]=v,T.addEventListener("dispose",m));let N=S.program;n.updateUBOMapping(T,N);let C=t.render.frame;r[T.id]!==C&&(f(T),r[T.id]=C)}function h(T){let S=u();T.__bindingPointIndex=S;let v=i.createBuffer(),N=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,N,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let S=s[T.id],v=T.uniforms,N=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,I=v.length;C<I;C++){let P=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,y=P.length;b<y;b++){let R=P[b];if(p(R,C,b,N)===!0){let G=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],H=0;for(let $=0;$<O.length;$++){let z=O[$],Q=_(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,G+H,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,S,v,N){let C=T.value,I=S+"_"+v;if(N[I]===void 0)return typeof C=="number"||typeof C=="boolean"?N[I]=C:N[I]=C.clone(),!0;{let P=N[I];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return N[I]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(T){let S=T.uniforms,v=0,N=16;for(let I=0,P=S.length;I<P;I++){let b=Array.isArray(S[I])?S[I]:[S[I]];for(let y=0,R=b.length;y<R;y++){let G=b[y],O=Array.isArray(G.value)?G.value:[G.value];for(let H=0,$=O.length;H<$;H++){let z=O[H],Q=_(z),W=v%N,st=W%Q.boundary,ct=W+st;v+=st,ct!==0&&N-ct<Q.storage&&(v+=N-ct),G.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=Q.storage}}}let C=v%N;return C>0&&(v+=N-C),T.__size=v,T.__cache={},this}function _(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}function xr(i,t,e,n,s,r){zi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ys.x=r*zi.x-s*zi.y,ys.y=s*zi.x+r*zi.y):ys.copy(zi),i.copy(t),i.x+=ys.x,i.y+=ys.y,i.applyMatrix4(Gh)}function yr(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Yr.fromBufferAttribute(a,s),Zr.fromBufferAttribute(a,r),e.distanceSqToSegment(Yr,Zr,Qa,oh)>n)return;Qa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Qa);if(!(l<t.near||l>t.far))return{distance:l,point:oh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function uh(i,t,e,n,s,r,a){let o=fl.distanceSqToPoint(i);if(o<e){let l=new A;fl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Wl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function fh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function J0(i,t){let e=1-i;return e*e*t}function K0(i,t){return 2*(1-i)*i*t}function Q0(i,t){return i*i*t}function As(i,t,e,n){return J0(i,t)+K0(i,e)+Q0(i,n)}function j0(i,t){let e=1-i;return e*e*e*t}function tg(i,t){let e=1-i;return 3*e*e*i*t}function eg(i,t){return 3*(1-i)*i*i*t}function ng(i,t){return i*i*i*t}function Cs(i,t,e,n,s){return j0(i,t)+tg(i,e)+eg(i,n)+ng(i,s)}function Wh(i,t,e,n,s){let r,a;if(s===vg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=dh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=dh(r,i[r],i[r+1],a);return a&&ua(a,a.next)&&(zs(a),a=a.next),a}function pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ua(e,e.next)||fe(e.prev,e,e.next)===0)){if(zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(i,t,e,n,s,r,a){if(!i)return;!a&&r&&dg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?rg(i,n,s,r):sg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),zs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ag(pi(i),t,e),Os(i,t,e,n,s,r,2)):a===2&&og(i,t,e,n,s,r):Os(pi(i),t,e,n,s,r,1);break}}}function sg(i){let t=i.prev,e=i,n=i.next;if(fe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Vi(s,o,r,l,a,c,g.x,g.y)&&fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(fe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=o>l?o>c?o:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,d=_l(p,g,t,e,n),T=_l(_,m,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=d&&v&&v.z<=T;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Vi(o,h,l,u,c,f,S.x,S.y)&&fe(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Vi(o,h,l,u,c,f,v.x,v.y)&&fe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=d;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Vi(o,h,l,u,c,f,S.x,S.y)&&fe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=T;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Vi(o,h,l,u,c,f,v.x,v.y)&&fe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ag(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ua(s,r)&&Xh(s,n,n.next,r)&&Bs(s,r)&&Bs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zs(n),zs(n.next),n=i=r),n=n.next}while(n!==i);return pi(n)}function og(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gg(a,o)){let l=qh(a,o);a=pi(a,a.next),l=pi(l,l.next),Os(a,t,e,n,s,r,0),Os(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lg(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Wh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(mg(c));for(s.sort(cg),r=0;r<s.length;r++)e=hg(s[r],e);return e}function cg(i,t){return i.x-t.x}function hg(i,t){let e=ug(i,t);if(!e)return t;let n=qh(e,i);return pi(n,n.next),pi(e,e.next)}function ug(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Vi(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Bs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&fg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function fg(i,t){return fe(i.prev,i,t.prev)<0&&fe(t.next,i,i.next)<0}function dg(i,t,e,n){let s=i;do s.z===0&&(s.z=_l(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pg(s)}function pg(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function _l(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function gg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_g(i,t)&&(Bs(i,t)&&Bs(t,i)&&xg(i,t)&&(fe(i.prev,i,t.prev)||fe(i,t.prev,t))||ua(i,t)&&fe(i.prev,i,i.next)>0&&fe(t.prev,t,t.next)>0)}function fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ua(i,t){return i.x===t.x&&i.y===t.y}function Xh(i,t,e,n){let s=Tr(fe(i,t,e)),r=Tr(fe(i,t,n)),a=Tr(fe(e,n,i)),o=Tr(fe(e,n,t));return!!(s!==r&&a!==o||s===0&&wr(i,e,t)||r===0&&wr(i,n,t)||a===0&&wr(e,i,n)||o===0&&wr(e,t,n))}function wr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tr(i){return i>0?1:i<0?-1:0}function _g(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bs(i,t){return fe(i.prev,i,i.next)<0?fe(i,t,i.next)>=0&&fe(i,i.prev,t)>=0:fe(i,t,i.prev)<0||fe(i,i.next,t)<0}function xg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qh(i,t){let e=new xl(i.i,i.x,i.y),n=new xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function dh(i,t,e,n){let s=new xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function ph(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function mh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Mg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Er(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vh(){return performance.now()}var xu,ac,vu,yh,Pl,yn,Hn,Ce,Ke,cn,Hi,Lr,oc,lc,yu,ai,Mu,Su,bu,wu,Tu,Eu,Au,Cu,so,ro,Ru,Iu,Pu,Lu,Uu,Du,Nu,Fu,Ou,ao,oo,lo,qi,co,ho,uo,fo,Mh,Bu,zu,Vn,Ll,Ul,Dl,vi,ku,Nl,Fl,Sh,Yi,Zi,po,mo,la,go,li,_o,je,Vu,$s,ln,Ma,ci,En,bh,wh,Is,Ol,hi,Sn,nn,Bl,zl,$i,Th,Eh,Ah,Qe,Ch,Rh,Gi,Ji,Ih,kl,Ph,Vl,Hl,Ar,Cr,Rr,Ir,xo,vo,yo,Mo,So,bo,wo,To,Eo,Ao,Co,Ro,Io,Po,Lo,Uo,Do,No,Fo,Oo,Bo,Pr,zo,ko,Lh,Vo,Ho,Go,Ur,Wo,Sa,cc,hc,uc,Hu,Gu,Uh,Wu,zn,Le,is,ca,Qt,Si,fc,Xu,qu,Yu,Dh,Zu,$u,Ju,Ku,Xo,dc,bn,Dr,Gn,Te,ba,qo,et,Ht,Ta,pc,Yt,mc,gc,_c,xc,vc,bi,Yo,sf,Fr,rf,De,ne,Zo,Ne,Or,$o,Wn,A,Aa,yc,ui,mn,Ze,Js,wi,Ti,Ei,Un,Dn,jn,ms,Ks,Qs,ti,af,gs,Ra,fi,gn,Ia,js,Nn,Pa,tr,La,Ps,ae,Ai,$e,of,lf,Fn,er,Be,Mc,Sc,hn,Br,cf,bc,Ci,_n,nr,_s,hf,uf,wc,Tc,Ec,Ac,ff,Ri,Ua,Se,Je,xn,Da,vn,Ii,Pi,Cc,Na,Fa,Oa,Ba,za,ka,kn,Fh,On,ir,Ut,Ee,df,un,pe,me,sr,Ue,zr,kr,jt,pf,He,Ha,Li,ze,xs,Me,ge,Rc,ei,rr,Ic,ar,or,lr,Ga,cr,Pc,hr,Ot,An,$n,_f,xf,xe,Vr,Bn,Lc,Uc,_e,Ui,Di,Jo,Hr,Ko,Wa,vf,yf,Mn,ni,fr,Ls,tn,Sf,bf,wf,Tf,Ef,Af,Cf,Rf,If,Pf,Lf,Uf,Df,Nf,Ff,Of,Bf,zf,kf,Vf,Hf,Gf,Wf,Xf,qf,Yf,Zf,$f,Jf,Kf,Qf,jf,td,ed,nd,id,sd,rd,ad,od,ld,cd,hd,ud,fd,dd,pd,md,gd,_d,xd,vd,yd,Md,Sd,bd,wd,Td,Ed,Ad,Cd,Rd,Id,Pd,Ld,Ud,Dd,Nd,Fd,Od,Bd,zd,kd,Vd,Hd,Gd,Wd,Xd,qd,Yd,Zd,$d,Jd,Kd,Qd,jd,tp,ep,np,ip,sp,rp,ap,op,lp,cp,hp,up,fp,dp,pp,mp,gp,_p,xp,vp,yp,Mp,Sp,bp,wp,Tp,Ep,Ap,Cp,Rp,Ip,Pp,Lp,Up,Dp,Np,Fp,Op,Bp,zp,kp,Vp,Hp,Gp,Wp,Xp,qp,Yp,Zp,$p,Jp,Kp,Qp,jp,tm,Wt,ht,an,dr,ii,em,Qi,ki,Dc,oi,Xa,Nc,qa,Ya,Za,$a,ri,Ni,Fc,Xn,Gr,zh,kc,kh,Vh,Hh,Vc,Hc,Gc,Wc,Xc,Qo,jo,tl,Ja,Xi,s0,r0,Zc,mr,p0,m0,_0,T0,nl,il,L0,sl,rl,F0,O0,z0,al,ie,W0,Es,X0,q0,ol,ll,si,Y0,ji,Wr,qn,cl,Ie,Xr,ts,Fi,vs,Oi,Bi,zi,ys,Gh,gr,Ms,_r,sh,Ka,rh,Us,qr,Yr,Zr,ah,Ss,vr,Qa,oh,hl,lh,ch,ul,Ds,hh,fl,Mr,Sr,$r,Jr,Ge,Ns,dl,br,ja,to,eo,Yn,Kr,pl,Qr,ml,jr,es,ta,ea,gl,na,di,Fs,ig,Rs,ia,yg,Cn,mi,gi,sa,Rn,ns,vl,yl,Ml,en,_i,Sl,bl,wl,ra,xi,Tl,El,bg,Al,ks,Vs,no,gh,_h,aa,xh,bs,io,Cl,fn,Rl,Zn,oa,Xl,wg,ql,Tg,Eg,Ag,Cg,Rg,Ig,Pg,Il,ce,Wg,Hs,We=we(()=>{xu=0,ac=1,vu=2,yh=1,Pl=2,yn=3,Hn=0,Ce=1,Ke=2,cn=0,Hi=1,Lr=2,oc=3,lc=4,yu=5,ai=100,Mu=101,Su=102,bu=103,wu=104,Tu=200,Eu=201,Au=202,Cu=203,so=204,ro=205,Ru=206,Iu=207,Pu=208,Lu=209,Uu=210,Du=211,Nu=212,Fu=213,Ou=214,ao=0,oo=1,lo=2,qi=3,co=4,ho=5,uo=6,fo=7,Mh=0,Bu=1,zu=2,Vn=0,Ll=1,Ul=2,Dl=3,vi=4,ku=5,Nl=6,Fl=7,Sh=300,Yi=301,Zi=302,po=303,mo=304,la=306,go=1e3,li=1001,_o=1002,je=1003,Vu=1004,$s=1005,ln=1006,Ma=1007,ci=1008,En=1009,bh=1010,wh=1011,Is=1012,Ol=1013,hi=1014,Sn=1015,nn=1016,Bl=1017,zl=1018,$i=1020,Th=35902,Eh=1021,Ah=1022,Qe=1023,Ch=1024,Rh=1025,Gi=1026,Ji=1027,Ih=1028,kl=1029,Ph=1030,Vl=1031,Hl=1033,Ar=33776,Cr=33777,Rr=33778,Ir=33779,xo=35840,vo=35841,yo=35842,Mo=35843,So=36196,bo=37492,wo=37496,To=37808,Eo=37809,Ao=37810,Co=37811,Ro=37812,Io=37813,Po=37814,Lo=37815,Uo=37816,Do=37817,No=37818,Fo=37819,Oo=37820,Bo=37821,Pr=36492,zo=36494,ko=36495,Lh=36283,Vo=36284,Ho=36285,Go=36286,Ur=2300,Wo=2301,Sa=2302,cc=2400,hc=2401,uc=2402,Hu=3200,Gu=3201,Uh=0,Wu=1,zn="",Le="srgb",is="srgb-linear",ca="linear",Qt="srgb",Si=7680,fc=519,Xu=512,qu=513,Yu=514,Dh=515,Zu=516,$u=517,Ju=518,Ku=519,Xo=35044,dc="300 es",bn=2e3,Dr=2001,Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ba=Math.PI/180,qo=180/Math.PI;et=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],T=s[1],S=s[4],v=s[7],N=s[2],C=s[5],I=s[8];return r[0]=a*_+o*T+l*N,r[3]=a*m+o*S+l*C,r[6]=a*d+o*v+l*I,r[1]=c*_+h*T+u*N,r[4]=c*m+h*S+u*C,r[7]=c*d+h*v+u*I,r[2]=f*_+p*T+g*N,r[5]=f*m+p*S+g*C,r[8]=f*d+p*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ta.makeScale(t,e)),this}rotate(t){return this.premultiply(Ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ta=new Ht;pc={};Yt={enabled:!0,workingColorSpace:is,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qt&&(i.r=Tn(i.r),i.g=Tn(i.g),i.b=Tn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qt&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zn?ca:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};mc=[.64,.33,.3,.6,.15,.06],gc=[.2126,.7152,.0722],_c=[.3127,.329],xc=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vc=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[is]:{primaries:mc,whitePoint:_c,transfer:ca,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:gc,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:mc,whitePoint:_c,transfer:Qt,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:gc,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});Yo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=Nr("canvas")),bi.width=t.width,bi.height=t.height;let n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Tn(e[n]/255)*255):e[n]=Tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sf=0,Fr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ea(s[a].image)):r.push(Ea(s[a]))}else r=Ea(s);n.url=r}return e||(t.images[this.uuid]=n),n}};rf=0,De=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=ln,a=ci,o=Qe,l=En,c=i.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=wn(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case go:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case go:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Sh;De.DEFAULT_ANISOTROPY=1;ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(p+1)/2,N=(d+1)/2,C=(h+f)/4,I=(u+_)/4,P=(g+m)/4;return S>v&&S>N?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=C/n,r=I/n):v>N?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=P/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=I/r,s=P/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-_)/T,this.z=(f-h)/T,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends Gn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new De(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends Zo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Or=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},$o=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*_,T=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let N=Math.sqrt(S),C=Math.atan2(N,d*T);m=Math.sin(m*C)/N,o=Math.sin(o*C)/N}let v=o*T;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-o*p,t[e+2]=c*g+h*p+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Aa.copy(this).projectOnVector(t),this.sub(Aa)}reflect(t){return this.sub(Aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Aa=new A,yc=new Wn,ui=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ze):Ze.fromBufferAttribute(r,a),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),Ks.subVectors(this.max,ms),wi.subVectors(t.a,ms),Ti.subVectors(t.b,ms),Ei.subVectors(t.c,ms),Un.subVectors(Ti,wi),Dn.subVectors(Ei,Ti),jn.subVectors(wi,Ei);let e=[0,-Un.z,Un.y,0,-Dn.z,Dn.y,0,-jn.z,jn.y,Un.z,0,-Un.x,Dn.z,0,-Dn.x,jn.z,0,-jn.x,-Un.y,Un.x,0,-Dn.y,Dn.x,0,-jn.y,jn.x,0];return!Ca(e,wi,Ti,Ei,Ks)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,wi,Ti,Ei,Ks))?!1:(Qs.crossVectors(Un,Dn),e=[Qs.x,Qs.y,Qs.z],Ca(e,wi,Ti,Ei,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mn=[new A,new A,new A,new A,new A,new A,new A,new A],Ze=new A,Js=new ui,wi=new A,Ti=new A,Ei=new A,Un=new A,Dn=new A,jn=new A,ms=new A,Ks=new A,Qs=new A,ti=new A;af=new ui,gs=new A,Ra=new A,fi=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):af.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);let e=gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(Ra)),this.expandByPoint(gs.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gn=new A,Ia=new A,js=new A,Nn=new A,Pa=new A,tr=new A,La=new A,Ps=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ia.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Nn.copy(this.origin).sub(Ia);let r=t.distanceTo(e)*.5,a=-this.direction.dot(js),o=Nn.dot(this.direction),l=-Nn.dot(js),c=Nn.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ia).addScaledVector(js,f),p}intersectSphere(t,e){gn.subVectors(t.center,this.origin);let n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,s,r){Pa.subVectors(e,t),tr.subVectors(n,t),La.crossVectors(Pa,tr);let a=this.direction.dot(La),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Nn.subVectors(this.origin,t);let l=o*this.direction.dot(tr.crossVectors(Nn,tr));if(l<0)return null;let c=o*this.direction.dot(Pa.cross(Nn));if(c<0||l+c>a)return null;let h=-o*Nn.dot(La);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,p,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,p,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(of,t,lf)}lookAt(t,e,n){let s=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Fn.crossVectors(n,Be),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Fn.crossVectors(n,Be)),Fn.normalize(),er.crossVectors(Be,Fn),s[0]=Fn.x,s[4]=er.x,s[8]=Be.x,s[1]=Fn.y,s[5]=er.y,s[9]=Be.y,s[2]=Fn.z,s[6]=er.z,s[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],T=n[3],S=n[7],v=n[11],N=n[15],C=s[0],I=s[4],P=s[8],b=s[12],y=s[1],R=s[5],G=s[9],O=s[13],H=s[2],$=s[6],z=s[10],Q=s[14],W=s[3],st=s[7],ct=s[11],ft=s[15];return r[0]=a*C+o*y+l*H+c*W,r[4]=a*I+o*R+l*$+c*st,r[8]=a*P+o*G+l*z+c*ct,r[12]=a*b+o*O+l*Q+c*ft,r[1]=h*C+u*y+f*H+p*W,r[5]=h*I+u*R+f*$+p*st,r[9]=h*P+u*G+f*z+p*ct,r[13]=h*b+u*O+f*Q+p*ft,r[2]=g*C+_*y+m*H+d*W,r[6]=g*I+_*R+m*$+d*st,r[10]=g*P+_*G+m*z+d*ct,r[14]=g*b+_*O+m*Q+d*ft,r[3]=T*C+S*y+v*H+N*W,r[7]=T*I+S*R+v*$+N*st,r[11]=T*P+S*G+v*z+N*ct,r[15]=T*b+S*O+v*Q+N*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+_*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],T=u*m*c-_*f*c+_*l*p-o*m*p-u*l*d+o*f*d,S=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,v=h*_*c-g*u*c+g*o*p-a*_*p-h*o*d+a*u*d,N=g*u*l-h*_*l-g*o*f+a*_*f+h*o*m-a*u*m,C=e*T+n*S+s*v+r*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=T*I,t[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*I,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*d+n*l*d)*I,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*I,t[4]=S*I,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*I,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*I,t[8]=v*I,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*d-e*u*d)*I,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*d+e*o*d)*I,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*I,t[12]=N*I,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*I,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,_=a*h,m=a*u,d=o*u,T=l*c,S=l*h,v=l*u,N=n.x,C=n.y,I=n.z;return s[0]=(1-(_+d))*N,s[1]=(p+v)*N,s[2]=(g-S)*N,s[3]=0,s[4]=(p-v)*C,s[5]=(1-(f+d))*C,s[6]=(m+T)*C,s[7]=0,s[8]=(g+S)*I,s[9]=(m-T)*I,s[10]=(1-(f+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ai.set(s[0],s[1],s[2]).length(),a=Ai.set(s[4],s[5],s[6]).length(),o=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$e.copy(this);let c=1/r,h=1/a,u=1/o;return $e.elements[0]*=c,$e.elements[1]*=c,$e.elements[2]*=c,$e.elements[4]*=h,$e.elements[5]*=h,$e.elements[6]*=h,$e.elements[8]*=u,$e.elements[9]*=u,$e.elements[10]*=u,e.setFromRotationMatrix($e),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=bn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(o===bn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,p=(n+s)*h,g,_;if(o===bn)g=(a+r)*u,_=-2*u;else if(o===Dr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ai=new A,$e=new ae,of=new A(0,0,0),lf=new A(1,1,1),Fn=new A,er=new A,Be=new A,Mc=new ae,Sc=new Wn,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cf=0,bc=new A,Ci=new Wn,_n=new ae,nr=new A,_s=new A,hf=new A,uf=new Wn,wc=new A(1,0,0),Tc=new A(0,1,0),Ec=new A(0,0,1),Ac={type:"added"},ff={type:"removed"},Ri={type:"childadded",child:null},Ua={type:"childremoved",child:null},Se=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new A,e=new hn,n=new Wn,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ht}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(wc,t)}rotateY(t){return this.rotateOnAxis(Tc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wc,t)}translateY(t){return this.translateOnAxis(Tc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(_s,nr,this.up):_n.lookAt(nr,_s,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(_n),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ac),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ff),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ac),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Se.DEFAULT_UP=new A(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Je=new A,xn=new A,Da=new A,vn=new A,Ii=new A,Pi=new A,Cc=new A,Na=new A,Fa=new A,Oa=new A,Ba=new ne,za=new ne,ka=new ne,kn=class i{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Je.subVectors(t,e),s.cross(Je);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Je.subVectors(s,e),xn.subVectors(n,e),Da.subVectors(t,e);let a=Je.dot(Je),o=Je.dot(xn),l=Je.dot(Da),c=xn.dot(xn),h=xn.dot(Da),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ba.setScalar(0),za.setScalar(0),ka.setScalar(0),Ba.fromBufferAttribute(t,e),za.fromBufferAttribute(t,n),ka.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ba,r.x),a.addScaledVector(za,r.y),a.addScaledVector(ka,r.z),a}static isFrontFacing(t,e,n,s){return Je.subVectors(n,e),xn.subVectors(t,e),Je.cross(xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),Je.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ii.subVectors(s,n),Pi.subVectors(r,n),Na.subVectors(t,n);let l=Ii.dot(Na),c=Pi.dot(Na);if(l<=0&&c<=0)return e.copy(n);Fa.subVectors(t,s);let h=Ii.dot(Fa),u=Pi.dot(Fa);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ii,a);Oa.subVectors(t,r);let p=Ii.dot(Oa),g=Pi.dot(Oa);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Pi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Cc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Cc,o);let d=1/(m+_+f);return a=_*d,o=f*d,e.copy(n).addScaledVector(Ii,a).addScaledVector(Pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},ir={h:0,s:0,l:0};Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Qu(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Va(a,r,t+1/3),this.g=Va(a,r,t),this.b=Va(a,r,t-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Yt.fromWorkingColorSpace(Ee.copy(this),t),Math.round(Ae(Ee.r*255,0,255))*65536+Math.round(Ae(Ee.g*255,0,255))*256+Math.round(Ae(Ee.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ee.copy(this),e);let n=Ee.r,s=Ee.g,r=Ee.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Le){Yt.fromWorkingColorSpace(Ee.copy(this),t);let e=Ee.r,n=Ee.g,s=Ee.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(ir);let n=wa(On.h,ir.h,e),s=wa(On.s,ir.s,e),r=wa(On.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new Ut;Ut.NAMES=Fh;df=0,un=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=wn(),this.name="",this.blending=Hi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ro,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==so&&(n.blendSrc=this.blendSrc),this.blendDst!==ro&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pe=class extends un{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},me=new A,sr=new et,Ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xo,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xo&&(t.usage=this.usage),t}},zr=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}},kr=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}},jt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},pf=0,He=new ae,Ha=new Se,Li=new A,ze=new ui,xs=new ui,Me=new A,ge=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?kr:zr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,e,n){return He.makeTranslation(t,e,n),this.applyMatrix4(He),this}scale(t,e,n){return He.makeScale(t,e,n),this.applyMatrix4(He),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(ze.min,xs.min),ze.expandByPoint(Me),Me.addVectors(ze.max,xs.max),ze.expandByPoint(Me)):(ze.expandByPoint(xs.min),ze.expandByPoint(xs.max))}ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Me.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(t,c),Me.add(Li)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new A,l[P]=new A;let c=new A,h=new A,u=new A,f=new et,p=new et,g=new et,_=new A,m=new A;function d(P,b,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[P].add(_),o[b].add(_),o[y].add(_),l[P].add(m),l[b].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,b=T.length;P<b;++P){let y=T[P],R=y.start,G=y.count;for(let O=R,H=R+G;O<H;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new A,v=new A,N=new A,C=new A;function I(P){N.fromBufferAttribute(s,P),C.copy(N);let b=o[P];S.copy(b),S.sub(N.multiplyScalar(N.dot(b))).normalize(),v.crossVectors(C,b);let R=v.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,R)}for(let P=0,b=T.length;P<b;++P){let y=T[P],R=y.start,G=y.count;for(let O=R,H=R+G;O<H;O+=3)I(t.getX(O+0)),I(t.getX(O+1)),I(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Ue(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=new ae,ei=new Ps,rr=new fi,Ic=new A,ar=new A,or=new A,lr=new A,Ga=new A,cr=new A,Pc=new A,hr=new A,Ot=class extends Se{constructor(t=new ge,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ga.fromBufferAttribute(u,t),a?cr.addScaledVector(Ga,h):cr.addScaledVector(Ga.sub(e),h))}e.add(cr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(rr.containsPoint(ei.origin)===!1&&(ei.intersectSphere(rr,Ic)===null||ei.origin.distanceToSquared(Ic)>(t.far-t.near)**2))&&(Rc.copy(r).invert(),ei.copy(t.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=a[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,N=S;v<N;v+=3){let C=o.getX(v),I=o.getX(v+1),P=o.getX(v+2);s=ur(this,d,t,n,c,h,u,C,I,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let T=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=ur(this,a,t,n,c,h,u,T,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=a[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,N=S;v<N;v+=3){let C=v,I=v+1,P=v+2;s=ur(this,d,t,n,c,h,u,C,I,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let T=m,S=m+1,v=m+2;s=ur(this,a,t,n,c,h,u,T,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};An=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(_,m,d,T,S,v,N,C,I,P,b){let y=v/I,R=N/P,G=v/2,O=N/2,H=C/2,$=I+1,z=P+1,Q=0,W=0,st=new A;for(let ct=0;ct<z;ct++){let ft=ct*R-O;for(let Dt=0;Dt<$;Dt++){let Tt=Dt*y-G;st[_]=Tt*T,st[m]=ft*S,st[d]=H,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[d]=C>0?1:-1,h.push(st.x,st.y,st.z),u.push(Dt/I),u.push(1-ct/P),Q+=1}}for(let ct=0;ct<P;ct++)for(let ft=0;ft<I;ft++){let Dt=f+ft+$*ct,Tt=f+ft+$*(ct+1),F=f+(ft+1)+$*(ct+1),q=f+(ft+1)+$*ct;l.push(Dt,Tt,q),l.push(Tt,F,q),W+=6}o.addGroup(p,W,b),p+=W,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};$n={clone:Ki,merge:Pe},_f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends un{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vr=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bn=new A,Lc=new et,Uc=new et,_e=class extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Uc),e.subVectors(Uc,Lc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ui=-90,Di=1,Jo=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _e(Ui,Di,t,e);s.layers=this.layers,this.add(s);let r=new _e(Ui,Di,t,e);r.layers=this.layers,this.add(r);let a=new _e(Ui,Di,t,e);a.layers=this.layers,this.add(a);let o=new _e(Ui,Di,t,e);o.layers=this.layers,this.add(o);let l=new _e(Ui,Di,t,e);l.layers=this.layers,this.add(l);let c=new _e(Ui,Di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hr=class extends De{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Yi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ko=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new An(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:cn});r.uniforms.tEquirect.value=e;let a=new Ot(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=ln),new Jo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wa=new A,vf=new A,yf=new Ht,Mn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wa.subVectors(n,e).cross(vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yf.getNormalMatrix(t),s=this.coplanarPoint(Wa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ni=new fi,fr=new A,Ls=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],T=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-p,v-d).normalize(),n[1].setComponents(l+r,f+c,m+p,v+d).normalize(),n[2].setComponents(l+a,f+h,m+g,v+T).normalize(),n[3].setComponents(l-a,f-h,m-g,v-T).normalize(),n[4].setComponents(l-o,f-u,m-_,v-S).normalize(),e===bn)n[5].setComponents(l+o,f+u,m+_,v+S).normalize();else if(e===Dr)n[5].setComponents(o,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fr.x=s.normal.x>0?t.max.x:t.min.x,fr.y=s.normal.y>0?t.max.y:t.min.y,fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};tn=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let T=d*f-a;for(let S=0;S<c;S++){let v=S*u-r;g.push(v,-T,0),_.push(0,0,1),m.push(S/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<o;T++){let S=T+c*d,v=T+c*(d+1),N=T+1+c*(d+1),C=T+1+c*d;p.push(S,v,C),p.push(v,N,C)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ff=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,qf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,td=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,pd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Md=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Td=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ed=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Pd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Kd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ap=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Rp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ip=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Np=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Fp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Hp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,qp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$p=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wt={alphahash_fragment:Sf,alphahash_pars_fragment:bf,alphamap_fragment:wf,alphamap_pars_fragment:Tf,alphatest_fragment:Ef,alphatest_pars_fragment:Af,aomap_fragment:Cf,aomap_pars_fragment:Rf,batching_pars_vertex:If,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Uf,bsdfs:Df,iridescence_fragment:Nf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Of,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:zf,clipping_planes_vertex:kf,color_fragment:Vf,color_pars_fragment:Hf,color_pars_vertex:Gf,color_vertex:Wf,common:Xf,cube_uv_reflection_fragment:qf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:Zf,displacementmap_vertex:$f,emissivemap_fragment:Jf,emissivemap_pars_fragment:Kf,colorspace_fragment:Qf,colorspace_pars_fragment:jf,envmap_fragment:td,envmap_common_pars_fragment:ed,envmap_pars_fragment:nd,envmap_pars_vertex:id,envmap_physical_pars_fragment:pd,envmap_vertex:sd,fog_vertex:rd,fog_pars_vertex:ad,fog_fragment:od,fog_pars_fragment:ld,gradientmap_pars_fragment:cd,lightmap_pars_fragment:hd,lights_lambert_fragment:ud,lights_lambert_pars_fragment:fd,lights_pars_begin:dd,lights_toon_fragment:md,lights_toon_pars_fragment:gd,lights_phong_fragment:_d,lights_phong_pars_fragment:xd,lights_physical_fragment:vd,lights_physical_pars_fragment:yd,lights_fragment_begin:Md,lights_fragment_maps:Sd,lights_fragment_end:bd,logdepthbuf_fragment:wd,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:Ed,logdepthbuf_vertex:Ad,map_fragment:Cd,map_pars_fragment:Rd,map_particle_fragment:Id,map_particle_pars_fragment:Pd,metalnessmap_fragment:Ld,metalnessmap_pars_fragment:Ud,morphinstance_vertex:Dd,morphcolor_vertex:Nd,morphnormal_vertex:Fd,morphtarget_pars_vertex:Od,morphtarget_vertex:Bd,normal_fragment_begin:zd,normal_fragment_maps:kd,normal_pars_fragment:Vd,normal_pars_vertex:Hd,normal_vertex:Gd,normalmap_pars_fragment:Wd,clearcoat_normal_fragment_begin:Xd,clearcoat_normal_fragment_maps:qd,clearcoat_pars_fragment:Yd,iridescence_pars_fragment:Zd,opaque_fragment:$d,packing:Jd,premultiplied_alpha_fragment:Kd,project_vertex:Qd,dithering_fragment:jd,dithering_pars_fragment:tp,roughnessmap_fragment:ep,roughnessmap_pars_fragment:np,shadowmap_pars_fragment:ip,shadowmap_pars_vertex:sp,shadowmap_vertex:rp,shadowmask_pars_fragment:ap,skinbase_vertex:op,skinning_pars_vertex:lp,skinning_vertex:cp,skinnormal_vertex:hp,specularmap_fragment:up,specularmap_pars_fragment:fp,tonemapping_fragment:dp,tonemapping_pars_fragment:pp,transmission_fragment:mp,transmission_pars_fragment:gp,uv_pars_fragment:_p,uv_pars_vertex:xp,uv_vertex:vp,worldpos_vertex:yp,background_vert:Mp,background_frag:Sp,backgroundCube_vert:bp,backgroundCube_frag:wp,cube_vert:Tp,cube_frag:Ep,depth_vert:Ap,depth_frag:Cp,distanceRGBA_vert:Rp,distanceRGBA_frag:Ip,equirect_vert:Pp,equirect_frag:Lp,linedashed_vert:Up,linedashed_frag:Dp,meshbasic_vert:Np,meshbasic_frag:Fp,meshlambert_vert:Op,meshlambert_frag:Bp,meshmatcap_vert:zp,meshmatcap_frag:kp,meshnormal_vert:Vp,meshnormal_frag:Hp,meshphong_vert:Gp,meshphong_frag:Wp,meshphysical_vert:Xp,meshphysical_frag:qp,meshtoon_vert:Yp,meshtoon_frag:Zp,points_vert:$p,points_frag:Jp,shadow_vert:Kp,shadow_frag:Qp,sprite_vert:jp,sprite_frag:tm},ht={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},an={basic:{uniforms:Pe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Pe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Pe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Pe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Pe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Pe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Pe([ht.points,ht.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Pe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Pe([ht.common,ht.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Pe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Pe([ht.sprite,ht.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Pe([ht.common,ht.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Pe([ht.lights,ht.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};an.physical={uniforms:Pe([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};dr={r:0,b:0,g:0},ii=new hn,em=new ae;Qi=class extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ki=4,Dc=[.125,.215,.35,.446,.526,.582],oi=20,Xa=new Qi,Nc=new Ut,qa=null,Ya=0,Za=0,$a=!1,ri=(1+Math.sqrt(5))/2,Ni=1/ri,Fc=[new A(-ri,Ni,0),new A(ri,Ni,0),new A(-Ni,0,ri),new A(Ni,0,ri),new A(0,ri,-Ni),new A(0,ri,Ni),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Xn=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qa,Ya,Za),this._renderer.xr.enabled=$a,t.scissorTest=!1,pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:nn,format:Qe,colorSpace:is,depthBuffer:!1},s=Oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lm(r)),this._blurMaterial=cm(r,t,e)}return s}_compileMaterial(t){let e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,Xa)}_sceneToCubeUV(t,e,n,s){let o=new _e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Nc),h.toneMapping=Vn,h.autoClear=!1;let p=new pe({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),g=new Ot(new An,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Nc),_=!0);for(let d=0;d<6;d++){let T=d%3;T===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):T===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let S=this._cubeSize;pr(s,T*S,d>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Yi||t.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;pr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Xa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Fc[(s-r-1)%Fc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ot(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*oi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):oi;m>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oi}`);let d=[],T=0;for(let I=0;I<oi;++I){let P=I/_,b=Math.exp(-P*P/2);d.push(b),I===0?T+=b:I<m&&(T+=2*b)}for(let I=0;I<d.length;I++)d[I]=d[I]/T;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let v=this._sizeLods[s],N=3*v*(s>S-ki?s-S+ki:0),C=4*(this._cubeSize-v);pr(e,N,C,3*v,2*v),l.setRenderTarget(e),l.render(u,Xa)}};Gr=class extends De{constructor(t,e,n,s,r,a,o,l,c,h=Gi){if(h!==Gi&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=hi),n===void 0&&h===Ji&&(n=$i),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zh=new De,kc=new Gr(1,1),kh=new Or,Vh=new $o,Hh=new Hr,Vc=[],Hc=[],Gc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);Qo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fm(e.type)}},jo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n0(e.type)}},tl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ja=/(\w+)(\])?(\[|\.)?/g;Xi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);i0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};s0=37297,r0=0;Zc=new Ht;mr=new A;p0=/^[ \t]*#include +<([\w\d./]+)>/gm;m0=new Map;_0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;T0=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new il(t),e.set(t,n)),n}},il=class{constructor(t){this.id=T0++,this.code=t,this.usedTimes=0}};L0=0;sl=class extends un{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends un{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},F0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;z0={[ao]:oo,[lo]:uo,[co]:fo,[qi]:ho,[oo]:ao,[uo]:lo,[fo]:co,[ho]:qi};al=class extends _e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ie=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},W0={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(W0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},X0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new De,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:X0,fragmentShader:q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ll=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,_=new ol,m=e.getContextAttributes(),d=null,T=null,S=[],v=[],N=new et,C=null,I=new _e;I.viewport=new ne;let P=new _e;P.viewport=new ne;let b=[I,P],y=new al,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let q=S[F];return q===void 0&&(q=new Es,S[F]=q),q.getTargetRaySpace()},this.getControllerGrip=function(F){let q=S[F];return q===void 0&&(q=new Es,S[F]=q),q.getGripSpace()},this.getHand=function(F){let q=S[F];return q===void 0&&(q=new Es,S[F]=q),q.getHandSpace()};function O(F){let q=v.indexOf(F.inputSource);if(q===-1)return;let ot=S[q];ot!==void 0&&(ot.update(F.inputSource,F.frame,c||a),ot.dispatchEvent({type:F.type,data:F.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let F=0;F<S.length;F++){let q=v[F];q!==null&&(v[F]=null,S[F].disconnect(q))}R=null,G=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,T=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Ne(p.framebufferWidth,p.framebufferHeight,{format:Qe,type:En,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,ot=null,j=null;m.depth&&(j=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=m.stencil?Ji:Gi,ot=m.stencil?$i:hi);let yt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new Ne(f.textureWidth,f.textureHeight,{format:Qe,type:En,depthTexture:new Gr(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(F){for(let q=0;q<F.removed.length;q++){let ot=F.removed[q],j=v.indexOf(ot);j>=0&&(v[j]=null,S[j].disconnect(ot))}for(let q=0;q<F.added.length;q++){let ot=F.added[q],j=v.indexOf(ot);if(j===-1){for(let bt=0;bt<S.length;bt++)if(bt>=v.length){v.push(ot),j=bt;break}else if(v[bt]===null){v[bt]=ot,j=bt;break}if(j===-1)break}let yt=S[j];yt&&yt.connect(ot)}}let z=new A,Q=new A;function W(F,q,ot){z.setFromMatrixPosition(q.matrixWorld),Q.setFromMatrixPosition(ot.matrixWorld);let j=z.distanceTo(Q),yt=q.projectionMatrix.elements,bt=ot.projectionMatrix.elements,It=yt[14]/(yt[10]-1),Lt=yt[14]/(yt[10]+1),J=(yt[9]+1)/yt[5],nt=(yt[9]-1)/yt[5],E=(yt[8]-1)/yt[0],Rt=(bt[8]+1)/bt[0],it=It*E,vt=It*Rt,lt=j/(-E+Rt),Nt=lt*-E;if(q.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Nt),F.translateZ(lt),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),yt[10]===-1)F.projectionMatrix.copy(q.projectionMatrix),F.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let _t=It+lt,w=Lt+lt,x=it-Nt,B=vt+(j-Nt),Y=J*Lt/w*_t,tt=nt*Lt/w*_t;F.projectionMatrix.makePerspective(x,B,Y,tt,_t,w),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function st(F,q){q===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(q.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let q=F.near,ot=F.far;_.texture!==null&&(_.depthNear>0&&(q=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),y.near=P.near=I.near=q,y.far=P.far=I.far=ot,(R!==y.near||G!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,G=y.far),I.layers.mask=F.layers.mask|2,P.layers.mask=F.layers.mask|4,y.layers.mask=I.layers.mask|P.layers.mask;let j=F.parent,yt=y.cameras;st(y,j);for(let bt=0;bt<yt.length;bt++)st(yt[bt],j);yt.length===2?W(y,I,P):y.projectionMatrix.copy(I.projectionMatrix),ct(F,y,j)};function ct(F,q,ot){ot===null?F.matrix.copy(q.matrixWorld):(F.matrix.copy(ot.matrixWorld),F.matrix.invert(),F.matrix.multiply(q.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(q.projectionMatrix),F.projectionMatrixInverse.copy(q.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=qo*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ft=null;function Dt(F,q){if(h=q.getViewerPose(c||a),g=q,h!==null){let ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let j=!1;ot.length!==y.cameras.length&&(y.cameras.length=0,j=!0);for(let bt=0;bt<ot.length;bt++){let It=ot[bt],Lt=null;if(p!==null)Lt=p.getViewport(It);else{let nt=u.getViewSubImage(f,It);Lt=nt.viewport,bt===0&&(t.setRenderTargetTextures(T,nt.colorTexture,f.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(T))}let J=b[bt];J===void 0&&(J=new _e,J.layers.enable(bt),J.viewport=new ne,b[bt]=J),J.matrix.fromArray(It.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(It.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),bt===0&&(y.matrix.copy(J.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),j===!0&&y.cameras.push(J)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let bt=u.getDepthInformation(ot[0]);bt&&bt.isValid&&bt.texture&&_.init(t,bt,s.renderState)}}for(let ot=0;ot<S.length;ot++){let j=v[ot],yt=S[ot];j!==null&&yt!==void 0&&yt.update(j,q,c||a)}ft&&ft(F,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Tt=new Bh;Tt.setAnimationLoop(Dt),this.setAnimationLoop=function(F){ft=F},this.dispose=function(){}}},si=new hn,Y0=new ae;ji=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=Vn,this.toneMappingExposure=1;let v=this,N=!1,C=0,I=0,P=null,b=-1,y=null,R=new ne,G=new ne,O=null,H=new Ut(0),$=0,z=e.width,Q=e.height,W=1,st=null,ct=null,ft=new ne(0,0,z,Q),Dt=new ne(0,0,z,Q),Tt=!1,F=new Ls,q=!1,ot=!1,j=new ae,yt=new ae,bt=new A,It=new ne,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function nt(){return P===null?W:1}let E=n;function Rt(M,U){return e.getContext(M,U)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),E===null){let U="webgl2";if(E=Rt(U,M),E===null)throw Rt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let it,vt,lt,Nt,_t,w,x,B,Y,tt,Z,wt,ut,xt,qt,rt,Mt,Ft,Bt,St,Zt,Gt,se,L;function dt(){it=new um(E),it.init(),Gt=new G0(E,it),vt=new rm(E,it,t,Gt),lt=new k0(E,it),vt.reverseDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),Nt=new pm(E),_t=new A0,w=new H0(E,it,lt,_t,vt,Gt,Nt),x=new om(v),B=new hm(v),Y=new Mf(E),se=new im(E,Y),tt=new fm(E,Y,Nt,se),Z=new gm(E,tt,Y,Nt),Bt=new mm(E,vt,w),rt=new am(_t),wt=new E0(v,x,B,it,vt,se,rt),ut=new Z0(v,_t),xt=new R0,qt=new N0(it),Ft=new nm(v,x,B,lt,Z,p,l),Mt=new B0(v,Z,vt),L=new $0(E,Nt,vt,lt),St=new sm(E,it,Nt),Zt=new dm(E,it,Nt),Nt.programs=wt.programs,v.capabilities=vt,v.extensions=it,v.properties=_t,v.renderLists=xt,v.shadowMap=Mt,v.state=lt,v.info=Nt}dt();let X=new ll(v,E);this.xr=X,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let M=it.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=it.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize(z,Q,!1))},this.getSize=function(M){return M.set(z,Q)},this.setSize=function(M,U,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=M,Q=U,e.width=Math.floor(M*W),e.height=Math.floor(U*W),k===!0&&(e.style.width=M+"px",e.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(z*W,Q*W).floor()},this.setDrawingBufferSize=function(M,U,k){z=M,Q=U,W=k,e.width=Math.floor(M*k),e.height=Math.floor(U*k),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(ft)},this.setViewport=function(M,U,k,V){M.isVector4?ft.set(M.x,M.y,M.z,M.w):ft.set(M,U,k,V),lt.viewport(R.copy(ft).multiplyScalar(W).round())},this.getScissor=function(M){return M.copy(Dt)},this.setScissor=function(M,U,k,V){M.isVector4?Dt.set(M.x,M.y,M.z,M.w):Dt.set(M,U,k,V),lt.scissor(G.copy(Dt).multiplyScalar(W).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(M){lt.setScissorTest(Tt=M)},this.setOpaqueSort=function(M){st=M},this.setTransparentSort=function(M){ct=M},this.getClearColor=function(M){return M.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(M=!0,U=!0,k=!0){let V=0;if(M){let D=!1;if(P!==null){let at=P.texture.format;D=at===Hl||at===Vl||at===kl}if(D){let at=P.texture.type,mt=at===En||at===hi||at===Is||at===$i||at===Bl||at===zl,Et=Ft.getClearColor(),At=Ft.getClearAlpha(),zt=Et.r,Vt=Et.g,Ct=Et.b;mt?(g[0]=zt,g[1]=Vt,g[2]=Ct,g[3]=At,E.clearBufferuiv(E.COLOR,0,g)):(_[0]=zt,_[1]=Vt,_[2]=Ct,_[3]=At,E.clearBufferiv(E.COLOR,0,_))}else V|=E.COLOR_BUFFER_BIT}U&&(V|=E.DEPTH_BUFFER_BIT),k&&(V|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),xt.dispose(),qt.dispose(),_t.dispose(),x.dispose(),B.dispose(),Z.dispose(),se.dispose(),L.dispose(),wt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ql),X.removeEventListener("sessionend",jl),Qn.stop()};function K(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let M=Nt.autoReset,U=Mt.enabled,k=Mt.autoUpdate,V=Mt.needsUpdate,D=Mt.type;dt(),Nt.autoReset=M,Mt.enabled=U,Mt.autoUpdate=k,Mt.needsUpdate=V,Mt.type=D}function pt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function kt(M){let U=M.target;U.removeEventListener("dispose",kt),de(U)}function de(M){be(M),_t.remove(M)}function be(M){let U=_t.get(M).programs;U!==void 0&&(U.forEach(function(k){wt.releaseProgram(k)}),M.isShaderMaterial&&wt.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,k,V,D,at){U===null&&(U=Lt);let mt=D.isMesh&&D.matrixWorld.determinant()<0,Et=pu(M,U,k,V,D);lt.setMaterial(V,mt);let At=k.index,zt=1;if(V.wireframe===!0){if(At=tt.getWireframeAttribute(k),At===void 0)return;zt=2}let Vt=k.drawRange,Ct=k.attributes.position,$t=Vt.start*zt,re=(Vt.start+Vt.count)*zt;at!==null&&($t=Math.max($t,at.start*zt),re=Math.min(re,(at.start+at.count)*zt)),At!==null?($t=Math.max($t,0),re=Math.min(re,At.count)):Ct!=null&&($t=Math.max($t,0),re=Math.min(re,Ct.count));let oe=re-$t;if(oe<0||oe===1/0)return;se.setup(D,V,Et,k,At);let Fe,Jt=St;if(At!==null&&(Fe=Y.get(At),Jt=Zt,Jt.setIndex(Fe)),D.isMesh)V.wireframe===!0?(lt.setLineWidth(V.wireframeLinewidth*nt()),Jt.setMode(E.LINES)):Jt.setMode(E.TRIANGLES);else if(D.isLine){let Pt=V.linewidth;Pt===void 0&&(Pt=1),lt.setLineWidth(Pt*nt()),D.isLineSegments?Jt.setMode(E.LINES):D.isLineLoop?Jt.setMode(E.LINE_LOOP):Jt.setMode(E.LINE_STRIP)}else D.isPoints?Jt.setMode(E.POINTS):D.isSprite&&Jt.setMode(E.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Jt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Jt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let Pt=D._multiDrawStarts,pn=D._multiDrawCounts,Kt=D._multiDrawCount,Ye=At?Y.get(At).bytesPerElement:1,Mi=_t.get(V).currentProgram.getUniforms();for(let Oe=0;Oe<Kt;Oe++)Mi.setValue(E,"_gl_DrawID",Oe),Jt.render(Pt[Oe]/Ye,pn[Oe])}else if(D.isInstancedMesh)Jt.renderInstances($t,oe,D.count);else if(k.isInstancedBufferGeometry){let Pt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,pn=Math.min(k.instanceCount,Pt);Jt.renderInstances($t,oe,pn)}else Jt.render($t,oe)};function te(M,U,k){M.transparent===!0&&M.side===Ke&&M.forceSinglePass===!1?(M.side=Ce,M.needsUpdate=!0,Zs(M,U,k),M.side=Hn,M.needsUpdate=!0,Zs(M,U,k),M.side=Ke):Zs(M,U,k)}this.compile=function(M,U,k=null){k===null&&(k=M),d=qt.get(k),d.init(U),S.push(d),k.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),M!==k&&M.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(d.pushLight(D),D.castShadow&&d.pushShadow(D))}),d.setupLights();let V=new Set;return M.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let at=D.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){let Et=at[mt];te(Et,k,D),V.add(Et)}else te(at,k,D),V.add(at)}),S.pop(),d=null,V},this.compileAsync=function(M,U,k=null){let V=this.compile(M,U,k);return new Promise(D=>{function at(){if(V.forEach(function(mt){_t.get(mt).currentProgram.isReady()&&V.delete(mt)}),V.size===0){D(M);return}setTimeout(at,10)}it.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let qe=null;function dn(M){qe&&qe(M)}function Ql(){Qn.stop()}function jl(){Qn.start()}let Qn=new Bh;Qn.setAnimationLoop(dn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(M){qe=M,X.setAnimationLoop(M),M===null?Qn.stop():Qn.start()},X.addEventListener("sessionstart",Ql),X.addEventListener("sessionend",jl),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,U,P),d=qt.get(M,S.length),d.init(U),S.push(d),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),F.setFromProjectionMatrix(yt),ot=this.localClippingEnabled,q=rt.init(this.clippingPlanes,ot),m=xt.get(M,T.length),m.init(),T.push(m),X.enabled===!0&&X.isPresenting===!0){let at=v.xr.getDepthSensingMesh();at!==null&&ya(at,U,-1/0,v.sortObjects)}ya(M,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(st,ct),J=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,J&&Ft.addToRenderList(m,M),this.info.render.frame++,q===!0&&rt.beginShadows();let k=d.state.shadowsArray;Mt.render(k,M,U),q===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,D=m.transmissive;if(d.setupLights(),U.isArrayCamera){let at=U.cameras;if(D.length>0)for(let mt=0,Et=at.length;mt<Et;mt++){let At=at[mt];ec(V,D,M,At)}J&&Ft.render(M);for(let mt=0,Et=at.length;mt<Et;mt++){let At=at[mt];tc(m,M,At,At.viewport)}}else D.length>0&&ec(V,D,M,U),J&&Ft.render(M),tc(m,M,U);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(v,M,U),se.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],q===!0&&rt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function ya(M,U,k,V){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||F.intersectsSprite(M)){V&&It.setFromMatrixPosition(M.matrixWorld).applyMatrix4(yt);let mt=Z.update(M),Et=M.material;Et.visible&&m.push(M,mt,Et,k,It.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||F.intersectsObject(M))){let mt=Z.update(M),Et=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),It.copy(M.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),It.copy(mt.boundingSphere.center)),It.applyMatrix4(M.matrixWorld).applyMatrix4(yt)),Array.isArray(Et)){let At=mt.groups;for(let zt=0,Vt=At.length;zt<Vt;zt++){let Ct=At[zt],$t=Et[Ct.materialIndex];$t&&$t.visible&&m.push(M,mt,$t,k,It.z,Ct)}}else Et.visible&&m.push(M,mt,Et,k,It.z,null)}}let at=M.children;for(let mt=0,Et=at.length;mt<Et;mt++)ya(at[mt],U,k,V)}function tc(M,U,k,V){let D=M.opaque,at=M.transmissive,mt=M.transparent;d.setupLightsView(k),q===!0&&rt.setGlobalState(v.clippingPlanes,k),V&&lt.viewport(R.copy(V)),D.length>0&&Ys(D,U,k),at.length>0&&Ys(at,U,k),mt.length>0&&Ys(mt,U,k),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function ec(M,U,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new Ne(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?nn:En,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let at=d.state.transmissionRenderTarget[V.id],mt=V.viewport||R;at.setSize(mt.z,mt.w);let Et=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(H),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),J&&Ft.render(k);let At=v.toneMapping;v.toneMapping=Vn;let zt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),q===!0&&rt.setGlobalState(v.clippingPlanes,V),Ys(M,k,V),w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at),it.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Ct=0,$t=U.length;Ct<$t;Ct++){let re=U[Ct],oe=re.object,Fe=re.geometry,Jt=re.material,Pt=re.group;if(Jt.side===Ke&&oe.layers.test(V.layers)){let pn=Jt.side;Jt.side=Ce,Jt.needsUpdate=!0,nc(oe,k,V,Fe,Jt,Pt),Jt.side=pn,Jt.needsUpdate=!0,Vt=!0}}Vt===!0&&(w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at))}v.setRenderTarget(Et),v.setClearColor(H,$),zt!==void 0&&(V.viewport=zt),v.toneMapping=At}function Ys(M,U,k){let V=U.isScene===!0?U.overrideMaterial:null;for(let D=0,at=M.length;D<at;D++){let mt=M[D],Et=mt.object,At=mt.geometry,zt=V===null?mt.material:V,Vt=mt.group;Et.layers.test(k.layers)&&nc(Et,U,k,At,zt,Vt)}}function nc(M,U,k,V,D,at){M.onBeforeRender(v,U,k,V,D,at),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),D.onBeforeRender(v,U,k,V,M,at),D.transparent===!0&&D.side===Ke&&D.forceSinglePass===!1?(D.side=Ce,D.needsUpdate=!0,v.renderBufferDirect(k,U,V,D,M,at),D.side=Hn,D.needsUpdate=!0,v.renderBufferDirect(k,U,V,D,M,at),D.side=Ke):v.renderBufferDirect(k,U,V,D,M,at),M.onAfterRender(v,U,k,V,D,at)}function Zs(M,U,k){U.isScene!==!0&&(U=Lt);let V=_t.get(M),D=d.state.lights,at=d.state.shadowsArray,mt=D.state.version,Et=wt.getParameters(M,D.state,at,U,k),At=wt.getProgramCacheKey(Et),zt=V.programs;V.environment=M.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(M.isMeshStandardMaterial?B:x).get(M.envMap||V.environment),V.envMapRotation=V.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,zt===void 0&&(M.addEventListener("dispose",kt),zt=new Map,V.programs=zt);let Vt=zt.get(At);if(Vt!==void 0){if(V.currentProgram===Vt&&V.lightsStateVersion===mt)return sc(M,Et),Vt}else Et.uniforms=wt.getUniforms(M),M.onBeforeCompile(Et,v),Vt=wt.acquireProgram(Et,At),zt.set(At,Vt),V.uniforms=Et.uniforms;let Ct=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),sc(M,Et),V.needsLights=gu(M),V.lightsStateVersion=mt,V.needsLights&&(Ct.ambientLightColor.value=D.state.ambient,Ct.lightProbe.value=D.state.probe,Ct.directionalLights.value=D.state.directional,Ct.directionalLightShadows.value=D.state.directionalShadow,Ct.spotLights.value=D.state.spot,Ct.spotLightShadows.value=D.state.spotShadow,Ct.rectAreaLights.value=D.state.rectArea,Ct.ltc_1.value=D.state.rectAreaLTC1,Ct.ltc_2.value=D.state.rectAreaLTC2,Ct.pointLights.value=D.state.point,Ct.pointLightShadows.value=D.state.pointShadow,Ct.hemisphereLights.value=D.state.hemi,Ct.directionalShadowMap.value=D.state.directionalShadowMap,Ct.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ct.spotShadowMap.value=D.state.spotShadowMap,Ct.spotLightMatrix.value=D.state.spotLightMatrix,Ct.spotLightMap.value=D.state.spotLightMap,Ct.pointShadowMap.value=D.state.pointShadowMap,Ct.pointShadowMatrix.value=D.state.pointShadowMatrix),V.currentProgram=Vt,V.uniformsList=null,Vt}function ic(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Xi.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function sc(M,U){let k=_t.get(M);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function pu(M,U,k,V,D){U.isScene!==!0&&(U=Lt),w.resetTextureUnits();let at=U.fog,mt=V.isMeshStandardMaterial?U.environment:null,Et=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:is,At=(V.isMeshStandardMaterial?B:x).get(V.envMap||mt),zt=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Vt=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!k.morphAttributes.position,$t=!!k.morphAttributes.normal,re=!!k.morphAttributes.color,oe=Vn;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(oe=v.toneMapping);let Fe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Jt=Fe!==void 0?Fe.length:0,Pt=_t.get(V),pn=d.state.lights;if(q===!0&&(ot===!0||M!==y)){let Ve=M===y&&V.id===b;rt.setState(V,M,Ve)}let Kt=!1;V.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==pn.state.version||Pt.outputColorSpace!==Et||D.isBatchedMesh&&Pt.batching===!1||!D.isBatchedMesh&&Pt.batching===!0||D.isBatchedMesh&&Pt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Pt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Pt.instancing===!1||!D.isInstancedMesh&&Pt.instancing===!0||D.isSkinnedMesh&&Pt.skinning===!1||!D.isSkinnedMesh&&Pt.skinning===!0||D.isInstancedMesh&&Pt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Pt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Pt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Pt.instancingMorph===!1&&D.morphTexture!==null||Pt.envMap!==At||V.fog===!0&&Pt.fog!==at||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==zt||Pt.vertexTangents!==Vt||Pt.morphTargets!==Ct||Pt.morphNormals!==$t||Pt.morphColors!==re||Pt.toneMapping!==oe||Pt.morphTargetsCount!==Jt)&&(Kt=!0):(Kt=!0,Pt.__version=V.version);let Ye=Pt.currentProgram;Kt===!0&&(Ye=Zs(V,U,D));let Mi=!1,Oe=!1,ds=!1,le=Ye.getUniforms(),rn=Pt.uniforms;if(lt.useProgram(Ye.program)&&(Mi=!0,Oe=!0,ds=!0),V.id!==b&&(b=V.id,Oe=!0),Mi||y!==M){lt.buffers.depth.getReversed()?(j.copy(M.projectionMatrix),ef(j),nf(j),le.setValue(E,"projectionMatrix",j)):le.setValue(E,"projectionMatrix",M.projectionMatrix),le.setValue(E,"viewMatrix",M.matrixWorldInverse);let Pn=le.map.cameraPosition;Pn!==void 0&&Pn.setValue(E,bt.setFromMatrixPosition(M.matrixWorld)),vt.logarithmicDepthBuffer&&le.setValue(E,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&le.setValue(E,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Oe=!0,ds=!0)}if(D.isSkinnedMesh){le.setOptional(E,D,"bindMatrix"),le.setOptional(E,D,"bindMatrixInverse");let Ve=D.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),le.setValue(E,"boneTexture",Ve.boneTexture,w))}D.isBatchedMesh&&(le.setOptional(E,D,"batchingTexture"),le.setValue(E,"batchingTexture",D._matricesTexture,w),le.setOptional(E,D,"batchingIdTexture"),le.setValue(E,"batchingIdTexture",D._indirectTexture,w),le.setOptional(E,D,"batchingColorTexture"),D._colorsTexture!==null&&le.setValue(E,"batchingColorTexture",D._colorsTexture,w));let ps=k.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0)&&Bt.update(D,k,Ye),(Oe||Pt.receiveShadow!==D.receiveShadow)&&(Pt.receiveShadow=D.receiveShadow,le.setValue(E,"receiveShadow",D.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(rn.envMap.value=At,rn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(rn.envMapIntensity.value=U.environmentIntensity),Oe&&(le.setValue(E,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&mu(rn,ds),at&&V.fog===!0&&ut.refreshFogUniforms(rn,at),ut.refreshMaterialUniforms(rn,V,W,Q,d.state.transmissionRenderTarget[M.id]),Xi.upload(E,ic(Pt),rn,w)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Xi.upload(E,ic(Pt),rn,w),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&le.setValue(E,"center",D.center),le.setValue(E,"modelViewMatrix",D.modelViewMatrix),le.setValue(E,"normalMatrix",D.normalMatrix),le.setValue(E,"modelMatrix",D.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ve=V.uniformsGroups;for(let Pn=0,Ln=Ve.length;Pn<Ln;Pn++){let rc=Ve[Pn];L.update(rc,Ye),L.bind(rc,Ye)}}return Ye}function mu(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function gu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,U,k){_t.get(M.texture).__webglTexture=U,_t.get(M.depthTexture).__webglTexture=k;let V=_t.get(M);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=k===void 0,V.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){let k=_t.get(M);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,k=0){P=M,C=U,I=k;let V=!0,D=null,at=!1,mt=!1;if(M){let At=_t.get(M);if(At.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(E.FRAMEBUFFER,null),V=!1;else if(At.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(At.__hasExternalTextures)w.rebindTextures(M,_t.get(M.texture).__webglTexture,_t.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ct=M.depthTexture;if(At.__boundDepthTexture!==Ct){if(Ct!==null&&_t.has(Ct)&&(M.width!==Ct.image.width||M.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}let zt=M.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(mt=!0);let Vt=_t.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Vt[U])?D=Vt[U][k]:D=Vt[U],at=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?D=_t.get(M).__webglMultisampledFramebuffer:Array.isArray(Vt)?D=Vt[k]:D=Vt,R.copy(M.viewport),G.copy(M.scissor),O=M.scissorTest}else R.copy(ft).multiplyScalar(W).floor(),G.copy(Dt).multiplyScalar(W).floor(),O=Tt;if(lt.bindFramebuffer(E.FRAMEBUFFER,D)&&V&&lt.drawBuffers(M,D),lt.viewport(R),lt.scissor(G),lt.setScissorTest(O),at){let At=_t.get(M.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+U,At.__webglTexture,k)}else if(mt){let At=_t.get(M.texture),zt=U||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,At.__webglTexture,k||0,zt)}b=-1},this.readRenderTargetPixels=function(M,U,k,V,D,at,mt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=_t.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){lt.bindFramebuffer(E.FRAMEBUFFER,Et);try{let At=M.texture,zt=At.format,Vt=At.type;if(!vt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-V&&k>=0&&k<=M.height-D&&E.readPixels(U,k,V,D,Gt.convert(zt),Gt.convert(Vt),at)}finally{let At=P!==null?_t.get(P).__webglFramebuffer:null;lt.bindFramebuffer(E.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(M,U,k,V,D,at,mt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=_t.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){let At=M.texture,zt=At.format,Vt=At.type;if(!vt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-V&&k>=0&&k<=M.height-D){lt.bindFramebuffer(E.FRAMEBUFFER,Et);let Ct=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ct),E.bufferData(E.PIXEL_PACK_BUFFER,at.byteLength,E.STREAM_READ),E.readPixels(U,k,V,D,Gt.convert(zt),Gt.convert(Vt),0);let $t=P!==null?_t.get(P).__webglFramebuffer:null;lt.bindFramebuffer(E.FRAMEBUFFER,$t);let re=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await tf(E,re,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ct),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,at),E.deleteBuffer(Ct),E.deleteSync(re),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,k=0){M.isTexture!==!0&&(ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);let V=Math.pow(2,-k),D=Math.floor(M.image.width*V),at=Math.floor(M.image.height*V),mt=U!==null?U.x:0,Et=U!==null?U.y:0;w.setTexture2D(M,0),E.copyTexSubImage2D(E.TEXTURE_2D,k,0,0,mt,Et,D,at),lt.unbindTexture()},this.copyTextureToTexture=function(M,U,k=null,V=null,D=0){M.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,M=arguments[1],U=arguments[2],D=arguments[3]||0,k=null);let at,mt,Et,At,zt,Vt,Ct,$t,re,oe=M.isCompressedTexture?M.mipmaps[D]:M.image;k!==null?(at=k.max.x-k.min.x,mt=k.max.y-k.min.y,Et=k.isBox3?k.max.z-k.min.z:1,At=k.min.x,zt=k.min.y,Vt=k.isBox3?k.min.z:0):(at=oe.width,mt=oe.height,Et=oe.depth||1,At=0,zt=0,Vt=0),V!==null?(Ct=V.x,$t=V.y,re=V.z):(Ct=0,$t=0,re=0);let Fe=Gt.convert(U.format),Jt=Gt.convert(U.type),Pt;U.isData3DTexture?(w.setTexture3D(U,0),Pt=E.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Pt=E.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Pt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,U.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,U.unpackAlignment);let pn=E.getParameter(E.UNPACK_ROW_LENGTH),Kt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Ye=E.getParameter(E.UNPACK_SKIP_PIXELS),Mi=E.getParameter(E.UNPACK_SKIP_ROWS),Oe=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,oe.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,oe.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,At),E.pixelStorei(E.UNPACK_SKIP_ROWS,zt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Vt);let ds=M.isDataArrayTexture||M.isData3DTexture,le=U.isDataArrayTexture||U.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let rn=_t.get(M),ps=_t.get(U),Ve=_t.get(rn.__renderTarget),Pn=_t.get(ps.__renderTarget);lt.bindFramebuffer(E.READ_FRAMEBUFFER,Ve.__webglFramebuffer),lt.bindFramebuffer(E.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let Ln=0;Ln<Et;Ln++)ds&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_t.get(M).__webglTexture,D,Vt+Ln),M.isDepthTexture?(le&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_t.get(U).__webglTexture,D,re+Ln),E.blitFramebuffer(At,zt,at,mt,Ct,$t,at,mt,E.DEPTH_BUFFER_BIT,E.NEAREST)):le?E.copyTexSubImage3D(Pt,D,Ct,$t,re+Ln,At,zt,at,mt):E.copyTexSubImage2D(Pt,D,Ct,$t,re+Ln,At,zt,at,mt);lt.bindFramebuffer(E.READ_FRAMEBUFFER,null),lt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else le?M.isDataTexture||M.isData3DTexture?E.texSubImage3D(Pt,D,Ct,$t,re,at,mt,Et,Fe,Jt,oe.data):U.isCompressedArrayTexture?E.compressedTexSubImage3D(Pt,D,Ct,$t,re,at,mt,Et,Fe,oe.data):E.texSubImage3D(Pt,D,Ct,$t,re,at,mt,Et,Fe,Jt,oe):M.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,D,Ct,$t,at,mt,Fe,Jt,oe.data):M.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,D,Ct,$t,oe.width,oe.height,Fe,oe.data):E.texSubImage2D(E.TEXTURE_2D,D,Ct,$t,at,mt,Fe,Jt,oe);E.pixelStorei(E.UNPACK_ROW_LENGTH,pn),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Kt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ye),E.pixelStorei(E.UNPACK_SKIP_ROWS,Mi),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Oe),D===0&&U.generateMipmaps&&E.generateMipmap(Pt),lt.unbindTexture()},this.copyTextureToTexture3D=function(M,U,k=null,V=null,D=0){return M.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,V=arguments[1]||null,M=arguments[2],U=arguments[3],D=arguments[4]||0),ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,k,V,D)},this.initRenderTarget=function(M){_t.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),lt.unbindTexture()},this.resetState=function(){C=0,I=0,P=null,lt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}},Wr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qn=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},cl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xo,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ie=new A,Xr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=on(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=on(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=on(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=on(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ts=class extends un{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vs=new A,Oi=new A,Bi=new A,zi=new et,ys=new et,Gh=new ae,gr=new A,Ms=new A,_r=new A,sh=new et,Ka=new et,rh=new et,Us=class extends Se{constructor(t=new ts){if(super(),this.isSprite=!0,this.type="Sprite",Fi===void 0){Fi=new ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cl(e,5);Fi.setIndex([0,1,2,0,2,3]),Fi.setAttribute("position",new Xr(n,3,0,!1)),Fi.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=Fi,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),Gh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-Bi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;xr(gr.set(-.5,-.5,0),Bi,a,Oi,s,r),xr(Ms.set(.5,-.5,0),Bi,a,Oi,s,r),xr(_r.set(.5,.5,0),Bi,a,Oi,s,r),sh.set(0,0),Ka.set(1,0),rh.set(1,1);let o=t.ray.intersectTriangle(gr,Ms,_r,!1,vs);if(o===null&&(xr(Ms.set(-.5,.5,0),Bi,a,Oi,s,r),Ka.set(0,1),o=t.ray.intersectTriangle(gr,_r,Ms,!1,vs),o===null))return;let l=t.ray.origin.distanceTo(vs);l<t.near||l>t.far||e.push({distance:l,point:vs.clone(),uv:kn.getInterpolation(vs,gr,Ms,_r,sh,Ka,rh,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};qr=class extends un{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Yr=new A,Zr=new A,ah=new ae,Ss=new Ps,vr=new fi,Qa=new A,oh=new A,hl=class extends Se{constructor(t=new ge,e=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Yr.fromBufferAttribute(e,s-1),Zr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Yr.distanceTo(Zr);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;ah.copy(s).invert(),Ss.copy(t.ray).applyMatrix4(ah);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){let d=h.getX(_),T=h.getX(_+1),S=yr(this,t,Ss,l,d,T);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),d=yr(this,t,Ss,l,_,m);d&&e.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){let d=yr(this,t,Ss,l,_,_+1);d&&e.push(d)}if(this.isLineLoop){let _=yr(this,t,Ss,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};lh=new A,ch=new A,ul=class extends hl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)lh.fromBufferAttribute(e,s),ch.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lh.distanceTo(ch);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ds=class extends un{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hh=new ae,fl=new Ps,Mr=new fi,Sr=new A,$r=class extends Se{constructor(t=new ge,e=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;hh.copy(s).invert(),fl.copy(t.ray).applyMatrix4(hh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,_=p;g<_;g++){let m=c.getX(g);Sr.fromBufferAttribute(u,m),uh(Sr,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,_=p;g<_;g++)Sr.fromBufferAttribute(u,g),uh(Sr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Jr=class extends De{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ge=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new A,s=[],r=[],a=[],o=new A,l=new ae;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ns=class extends Ge{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends Ns{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};br=new A,ja=new Wl,to=new Wl,eo=new Wl,Yn=class extends Ge{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(br.subVectors(s[0],s[1]).add(s[0]),c=br);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(br.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ja.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),to.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),eo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),to.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),eo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ja.calc(l),to.calc(l),eo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Kr=class extends Ge{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cs(t,s.x,r.x,a.x,o.x),Cs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends Ge{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cs(t,s.x,r.x,a.x,o.x),Cs(t,s.y,r.y,a.y,o.y),Cs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qr=class extends Ge{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Ge{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends Ge{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(As(t,s.x,r.x,a.x),As(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},es=class extends Ge{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(As(t,s.x,r.x,a.x),As(t,s.y,r.y,a.y),As(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Ge{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(fh(o,l.x,c.x,h.x,u.x),fh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},ea=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:Yn,CubicBezierCurve:Kr,CubicBezierCurve3:pl,EllipseCurve:Ns,LineCurve:Qr,LineCurve3:ml,QuadraticBezierCurve:jr,QuadraticBezierCurve3:es,SplineCurve:ta}),gl=class extends Ge{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ea[s.type]().fromJSON(s))}return this}},na=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qr(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new jr(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Kr(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ta(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ns(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},di=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],m=n/2,d=0;T(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(p,2));function T(){let v=new A,N=new A,C=0,I=(e-t)/n;for(let P=0;P<=r;P++){let b=[],y=P/r,R=y*(e-t)+t;for(let G=0;G<=s;G++){let O=G/s,H=O*l+o,$=Math.sin(H),z=Math.cos(H);N.x=R*$,N.y=-y*n+m,N.z=R*z,u.push(N.x,N.y,N.z),v.set($,I,z).normalize(),f.push(v.x,v.y,v.z),p.push(O,1-y),b.push(g++)}_.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){let y=_[b][P],R=_[b+1][P],G=_[b+1][P+1],O=_[b][P+1];(t>0||b!==0)&&(h.push(y,R,O),C+=3),(e>0||b!==r-1)&&(h.push(R,G,O),C+=3)}c.addGroup(d,C,0),d+=C}function S(v){let N=g,C=new et,I=new A,P=0,b=v===!0?t:e,y=v===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let R=g;for(let G=0;G<=s;G++){let H=G/s*l+o,$=Math.cos(H),z=Math.sin(H);I.x=b*z,I.y=m*y,I.z=b*$,u.push(I.x,I.y,I.z),f.push(0,y,0),C.x=$*.5+.5,C.y=z*.5*y+.5,p.push(C.x,C.y),g++}for(let G=0;G<s;G++){let O=N+G,H=R+G;v===!0?h.push(H,H+1,O):h.push(H+1,H,O),P+=3}c.addGroup(d,P,v===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fs=class extends na{constructor(t){super(t),this.uuid=wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new na().fromJSON(s))}return this}},ig={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,p;if(n&&(r=lg(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Os(r,a,e,o,l,p,0),a}};Rs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ph(t),mh(n,t);let a=t.length;e.forEach(ph);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,mh(n,e[l]);let o=ig.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};ia=class i extends ge{constructor(t=new Fs([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:yg,S,v=!1,N,C,I,P;d&&(S=d.getSpacedPoints(h),v=!0,f=!1,N=d.computeFrenetFrames(h,!1),C=new A,I=new A,P=new A),f||(m=0,p=0,g=0,_=0);let b=o.extractPoints(c),y=b.shape,R=b.holes;if(!Rs.isClockWise(y)){y=y.reverse();for(let J=0,nt=R.length;J<nt;J++){let E=R[J];Rs.isClockWise(E)&&(R[J]=E.reverse())}}let O=Rs.triangulateShape(y,R),H=y;for(let J=0,nt=R.length;J<nt;J++){let E=R[J];y=y.concat(E)}function $(J,nt,E){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(nt,E)}let z=y.length,Q=O.length;function W(J,nt,E){let Rt,it,vt,lt=J.x-nt.x,Nt=J.y-nt.y,_t=E.x-J.x,w=E.y-J.y,x=lt*lt+Nt*Nt,B=lt*w-Nt*_t;if(Math.abs(B)>Number.EPSILON){let Y=Math.sqrt(x),tt=Math.sqrt(_t*_t+w*w),Z=nt.x-Nt/Y,wt=nt.y+lt/Y,ut=E.x-w/tt,xt=E.y+_t/tt,qt=((ut-Z)*w-(xt-wt)*_t)/(lt*w-Nt*_t);Rt=Z+lt*qt-J.x,it=wt+Nt*qt-J.y;let rt=Rt*Rt+it*it;if(rt<=2)return new et(Rt,it);vt=Math.sqrt(rt/2)}else{let Y=!1;lt>Number.EPSILON?_t>Number.EPSILON&&(Y=!0):lt<-Number.EPSILON?_t<-Number.EPSILON&&(Y=!0):Math.sign(Nt)===Math.sign(w)&&(Y=!0),Y?(Rt=-Nt,it=lt,vt=Math.sqrt(x)):(Rt=lt,it=Nt,vt=Math.sqrt(x/2))}return new et(Rt/vt,it/vt)}let st=[];for(let J=0,nt=H.length,E=nt-1,Rt=J+1;J<nt;J++,E++,Rt++)E===nt&&(E=0),Rt===nt&&(Rt=0),st[J]=W(H[J],H[E],H[Rt]);let ct=[],ft,Dt=st.concat();for(let J=0,nt=R.length;J<nt;J++){let E=R[J];ft=[];for(let Rt=0,it=E.length,vt=it-1,lt=Rt+1;Rt<it;Rt++,vt++,lt++)vt===it&&(vt=0),lt===it&&(lt=0),ft[Rt]=W(E[Rt],E[vt],E[lt]);ct.push(ft),Dt=Dt.concat(ft)}for(let J=0;J<m;J++){let nt=J/m,E=p*Math.cos(nt*Math.PI/2),Rt=g*Math.sin(nt*Math.PI/2)+_;for(let it=0,vt=H.length;it<vt;it++){let lt=$(H[it],st[it],Rt);j(lt.x,lt.y,-E)}for(let it=0,vt=R.length;it<vt;it++){let lt=R[it];ft=ct[it];for(let Nt=0,_t=lt.length;Nt<_t;Nt++){let w=$(lt[Nt],ft[Nt],Rt);j(w.x,w.y,-E)}}}let Tt=g+_;for(let J=0;J<z;J++){let nt=f?$(y[J],Dt[J],Tt):y[J];v?(I.copy(N.normals[0]).multiplyScalar(nt.x),C.copy(N.binormals[0]).multiplyScalar(nt.y),P.copy(S[0]).add(I).add(C),j(P.x,P.y,P.z)):j(nt.x,nt.y,0)}for(let J=1;J<=h;J++)for(let nt=0;nt<z;nt++){let E=f?$(y[nt],Dt[nt],Tt):y[nt];v?(I.copy(N.normals[J]).multiplyScalar(E.x),C.copy(N.binormals[J]).multiplyScalar(E.y),P.copy(S[J]).add(I).add(C),j(P.x,P.y,P.z)):j(E.x,E.y,u/h*J)}for(let J=m-1;J>=0;J--){let nt=J/m,E=p*Math.cos(nt*Math.PI/2),Rt=g*Math.sin(nt*Math.PI/2)+_;for(let it=0,vt=H.length;it<vt;it++){let lt=$(H[it],st[it],Rt);j(lt.x,lt.y,u+E)}for(let it=0,vt=R.length;it<vt;it++){let lt=R[it];ft=ct[it];for(let Nt=0,_t=lt.length;Nt<_t;Nt++){let w=$(lt[Nt],ft[Nt],Rt);v?j(w.x,w.y+S[h-1].y,S[h-1].x+E):j(w.x,w.y,u+E)}}}F(),q();function F(){let J=s.length/3;if(f){let nt=0,E=z*nt;for(let Rt=0;Rt<Q;Rt++){let it=O[Rt];yt(it[2]+E,it[1]+E,it[0]+E)}nt=h+m*2,E=z*nt;for(let Rt=0;Rt<Q;Rt++){let it=O[Rt];yt(it[0]+E,it[1]+E,it[2]+E)}}else{for(let nt=0;nt<Q;nt++){let E=O[nt];yt(E[2],E[1],E[0])}for(let nt=0;nt<Q;nt++){let E=O[nt];yt(E[0]+z*h,E[1]+z*h,E[2]+z*h)}}n.addGroup(J,s.length/3-J,0)}function q(){let J=s.length/3,nt=0;ot(H,nt),nt+=H.length;for(let E=0,Rt=R.length;E<Rt;E++){let it=R[E];ot(it,nt),nt+=it.length}n.addGroup(J,s.length/3-J,1)}function ot(J,nt){let E=J.length;for(;--E>=0;){let Rt=E,it=E-1;it<0&&(it=J.length-1);for(let vt=0,lt=h+m*2;vt<lt;vt++){let Nt=z*vt,_t=z*(vt+1),w=nt+Rt+Nt,x=nt+it+Nt,B=nt+it+_t,Y=nt+Rt+_t;bt(w,x,B,Y)}}}function j(J,nt,E){l.push(J),l.push(nt),l.push(E)}function yt(J,nt,E){It(J),It(nt),It(E);let Rt=s.length/3,it=T.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Lt(it[0]),Lt(it[1]),Lt(it[2])}function bt(J,nt,E,Rt){It(J),It(nt),It(Rt),It(nt),It(E),It(Rt);let it=s.length/3,vt=T.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);Lt(vt[0]),Lt(vt[1]),Lt(vt[3]),Lt(vt[1]),Lt(vt[2]),Lt(vt[3])}function It(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Lt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ea[s.type]().fromJSON(s)),new i(n,t.options)}},yg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new et(r,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-u),new et(f,1-g),new et(_,1-d)]:[new et(o,1-l),new et(h,1-u),new et(p,1-g),new et(m,1-d)]}};Cn=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,f=new A,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let T=[],S=d/n,v=0;d===0&&a===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let N=0;N<=e;N++){let C=N/e;u.x=-t*Math.cos(s+C*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+C*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+v,1-S),T.push(c++)}h.push(T)}for(let d=0;d<n;d++)for(let T=0;T<e;T++){let S=h[d][T+1],v=h[d][T],N=h[d+1][T],C=h[d+1][T+1];(d!==0||a>0)&&p.push(S,v,C),(d!==n-1||l<Math.PI)&&p.push(v,N,C)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mi=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new A,u=new A,f=new A;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,T=(s+1)*p+g;a.push(_,m,T),a.push(m,d,T)}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},gi=class i extends ge{constructor(t=new es(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new et,h=new A,u=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(p,2));function _(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),T(),d()}function m(S){h=t.getPointAt(S/e,h);let v=a.normals[S],N=a.binormals[S];for(let C=0;C<=s;C++){let I=C/s*Math.PI*2,P=Math.sin(I),b=-Math.cos(I);l.x=b*v.x+P*N.x,l.y=b*v.y+P*N.y,l.z=b*v.z+P*N.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){let N=(s+1)*(S-1)+(v-1),C=(s+1)*S+(v-1),I=(s+1)*S+v,P=(s+1)*(S-1)+v;g.push(N,C,P),g.push(C,I,P)}}function T(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)c.x=S/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},sa=class extends xe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Rn=class extends un{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:r=t,o=2*e-n;break;case uc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=t,l=2*n-e;break;case uc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,T=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,S=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let N=0;N!==o;++N)r[N]=d*a[h+N]+T*a[c+N]+S*a[l+N]+v*a[u+N];return r}},yl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ml=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},en=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Sg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Wo;_i=class extends en{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Ur;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;Sl=class extends en{};Sl.prototype.ValueTypeName="color";bl=class extends en{};bl.prototype.ValueTypeName="number";wl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ra=class extends en{InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;xi=class extends en{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Ur;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;Tl=class extends en{};Tl.prototype.ValueTypeName="vector";El=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},bg=new El,Al=class{constructor(t){this.manager=t!==void 0?t:bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";ks=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Vs=class extends ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},no=new ae,gh=new A,_h=new A,aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(gh),_h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_h),e.updateMatrixWorld(),no.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(no),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(no)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xh=new ae,bs=new A,io=new A,Cl=class extends aa{constructor(){super(new _e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(bs),io.copy(n.position),io.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(io),n.updateMatrixWorld(),s.makeTranslation(-bs.x,-bs.y,-bs.z),xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh)}},fn=class extends ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rl=class extends aa{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zn=class extends ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},oa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=vh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};Xl="\\[\\]\\.:\\/",wg=new RegExp("["+Xl+"]","g"),ql="[^"+Xl+"]",Tg="[^"+Xl.replace("\\.","")+"]",Eg=/((?:WC+[\/:])*)/.source.replace("WC",ql),Ag=/(WCOD+)?/.source.replace("WCOD",Tg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),Ig=new RegExp("^"+Eg+Ag+Cg+Rg+"$"),Pg=["material","materials","bones","map"],Il=class{constructor(t,e,n){let s=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wg,"")}static parseTrackName(t){let e=Ig.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=Il;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Wg=new Float32Array(1),Hs=class extends ul{constructor(t=10,e=10,n=4473924,s=8947848){n=new Ut(n),s=new Ut(s);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,p=0,g=-o;f<=e;f++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);let _=f===r?n:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}let h=new ge;h.setAttribute("position",new jt(l,3)),h.setAttribute("color",new jt(c,3));let u=new qr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function rs(i){let t=new pe;return t.color.setScalar(i),t}var as,Yl=we(()=>{We();as=class extends qn{constructor(){super();let t=new An;t.deleteAttribute("uv");let e=new Rn({side:Ce}),n=new Rn,s=new fn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ot(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ot(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ot(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Ot(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ot(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Ot(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ot(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new Ot(t,rs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new Ot(t,rs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new Ot(t,rs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new Ot(t,rs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new Ot(t,rs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let d=new Ot(t,rs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});var fa,Zl=we(()=>{fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var ke,Lg,$l,Ug,Jn,os=we(()=>{We();ke=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Lg=new Qi(-1,1,1,-1,0,1),$l=class extends ge{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}},Ug=new $l,Jn=class{constructor(t){this._mesh=new Ot(Ug,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Lg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var da,Zh=we(()=>{We();os();da=class extends ke{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$n.clone(t.uniforms),this.material=new xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Jn(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Gs,pa,Jl=we(()=>{os();Gs=class extends ke{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},pa=class extends ke{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var ma,$h=we(()=>{We();Zl();Zh();Jl();Jl();ma=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new et);this._width=n.width,this._height=n.height,e=new Ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new da(fa),this.copyPass.material.blending=cn,this.clock=new oa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Gs!==void 0&&(a instanceof Gs?n=!0:a instanceof pa&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var ga,Jh=we(()=>{We();os();ga=class extends ke{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}});var Kh,Qh=we(()=>{We();Kh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var ls,jh=we(()=>{We();os();Zl();Qh();ls=class i extends ke{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new Ut(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ne(r,a,{type:nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Ne(r,a,{type:nn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Ne(r,a,{type:nn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Kh;this.highPassUniforms=$n.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=fa;this.copyUniforms=$n.clone(h.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Lr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ut,this.oldClearAlpha=1,this.basic=new pe,this.fsQuad=new Jn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new et(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new xe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new xe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ls.BlurDirectionX=new et(1,0);ls.BlurDirectionY=new et(0,1)});var tu,eu=we(()=>{tu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var _a,nu=we(()=>{We();os();eu();_a=class extends ke{constructor(){super();let t=tu;this.uniforms=$n.clone(t.uniforms),this.material=new sa({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Jn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===Qt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ll?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});function Xe(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ws.copy(t),Ws[n]=0,Ws.normalize();let c=.5*a/(a+o),h=1-Ws.angleTo(i)/l;return Math.sign(Ws[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ws,xa,iu=we(()=>{We();Ws=new A;xa=class extends An{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new A,l=new A,c=new A(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new A,_=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=Xe(g,l,"z","y",r,n),f[d+1]=1-Xe(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[d+0]=1-Xe(g,l,"z","y",r,n),f[d+1]=1-Xe(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[d+0]=1-Xe(g,l,"x","z",r,t),f[d+1]=Xe(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[d+0]=1-Xe(g,l,"x","z",r,t),f[d+1]=1-Xe(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[d+0]=1-Xe(g,l,"x","y",r,t),f[d+1]=1-Xe(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[d+0]=Xe(g,l,"x","y",r,t),f[d+1]=1-Xe(g,l,"y","x",r,e);break}}}});function Xs(i){let t=new ie;t.add(Xt(1.5,1.1,1.2,yi,0,-.35,0));let e=qs([[-1.02,0],[1.02,0],[0,.85]],1.35,sn);e.position.y=.24,t.add(e),t.add(Xt(.22,.5,.22,Kn,.55,.75,-.2)),t.add(Xt(.36,.64,.08,sn,-.33,-.56,.61));let n=he("#8fe3cc",{emissive:"#8fe3cc",emissiveIntensity:.4});return t.add(Xt(.44,.4,.08,n,.36,-.3,.61)),t.scale.setScalar(i),t.userData.okno=n,t}function su(){let i=matchMedia("(prefers-reduced-motion:reduce)").matches,t=320,e;try{e=new ji({alpha:!0,antialias:!0})}catch{return}e.setSize(t,t,!1),e.toneMapping=vi,e.toneMappingExposure=1.05;let n=new Xn(e),s=n.fromScene(new as,.04).texture,r=[...document.querySelectorAll("[data-ikona]")].map(l=>{let[c,h]=va[l.dataset.ikona](),u=new qn;u.environment=s,u.environmentIntensity=.55;let f=new Zn("#ffffff",2.4);f.position.set(3,4,5);let p=new Zn("#8fe3cc",1.2);p.position.set(-4,1,-2);let g=new ie;g.add(c),u.add(g,f,p);let _=new _e(30,1,.1,30);_.position.set(0,.5,6.1),_.lookAt(0,-.05,0);let m=document.createElement("canvas");m.width=m.height=t,l.append(m);let d={el:l,os:g,ruch:h,sc:u,kam:_,c:m.getContext("2d"),widac:!1,x:0,y:0,cx:0,cy:0,obrot:0},T=l.closest("[data-karta]")||l;return T.addEventListener("pointermove",S=>{let v=T.getBoundingClientRect();d.cx=((S.clientX-v.left)/v.width-.5)*1.7,d.cy=((S.clientY-v.top)/v.height-.5)*.9}),T.addEventListener("pointerleave",()=>{d.cx=d.cy=0}),T.addEventListener("click",()=>{d.obrot+=Math.PI*2}),d}),a=(l,c)=>{l.x+=(l.cx-l.x)*.1,l.y+=(l.cy-l.y)*.1,l.obrot*=.94,l.os.rotation.set(.12+l.y,-.35+Math.sin(c*.9)*.45+l.x+l.obrot,0),l.os.position.y=Math.sin(c*1.5)*.07,l.ruch(c),e.render(l.sc,l.kam),l.c.clearRect(0,0,t,t),l.c.drawImage(e.domElement,0,0),l.el.classList.add("jest3d")};if(i){r.forEach(l=>a(l,.6));return}let o=new IntersectionObserver(l=>l.forEach(c=>{r.find(h=>h.el===c.target).widac=c.isIntersecting}),{rootMargin:"80px"});r.forEach(l=>o.observe(l.el)),requestAnimationFrame(function l(c){r.forEach(h=>{h.widac&&a(h,c/1e3)}),requestAnimationFrame(l)})}var he,Kn,sn,yi,Dg,In,cs,Xt,Re,qs,va,ru=we(()=>{We();iu();Yl();he=(i,t={})=>new Rn({color:i,roughness:.32,metalness:.08,...t}),Kn=he("#8fe3cc"),sn=he("#0f6a5e"),yi=he("#ffffff"),Dg=he("#0b2e23"),In=he("#bfeee0",{metalness:.85,roughness:.2}),cs=(i,t,e=0,n=0,s=0)=>{let r=new Ot(i,t);return r.position.set(e,n,s),r},Xt=(i,t,e,n,s,r,a,o=.06)=>cs(new xa(i,t,e,4,Math.min(o,i/2.1,t/2.1,e/2.1)),n,s,r,a),Re=(i,t,e,n,s,r,a)=>cs(new di(i,t,e,40),n,s,r,a),qs=(i,t,e)=>{let n=new Fs(i.map(r=>new et(r[0],r[1]))),s=new ia(n,{depth:t,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:3});return s.translate(0,0,-t/2),new Ot(s,e)};va={rozmowa(){let i=new ie,t=(r,a,o,l)=>{let c=new ie;c.add(Xt(r,a,.4,o,0,0,0,.19));let h=qs([[0,0],[.42,0],[.04,-.4]],.2,o);return h.position.set(l*r*.28-.2,-a/2+.08,0),c.add(h),c},e=t(1.9,1.15,yi,-1),n=t(1.25,.8,Kn,1);e.position.set(-.18,.3,0),n.position.set(.62,-.55,.5);let s=[-.45,0,.45].map(r=>{let a=cs(new Cn(.13,24,24),sn,r,0,.24);return e.add(a),a});return i.add(e,n),[i,r=>{s.forEach((a,o)=>{a.position.y=Math.max(0,Math.sin(r*4-o*.8))*.2}),n.scale.setScalar(1+Math.sin(r*2)*.06)}]},waga(){let i=new ie;i.add(Re(.55,.68,.16,sn,0,-1.12,0),Re(.07,.09,2,In,0,-.1,0),cs(new Cn(.15,24,24),Kn,0,.95,0));let t=new ie;t.position.y=.8,t.add(Xt(2.3,.12,.14,In,0,0,0)),i.add(t);let e=[-1,1].map(n=>{let s=new ie;if([-.32,.32].forEach(r=>{let a=Re(.018,.018,.86,In,r/2,-.4,0);a.rotation.z=r>0?.39:-.39,s.add(a)}),s.add(Re(.5,.3,.14,Kn,0,-.85,0)),n<0){let r=Xs(.32);r.position.y=-.52,s.add(r)}else s.add(Xt(.42,.56,.07,yi,0,-.48,0,.03),Xt(.26,.04,.03,sn,0,-.36,.05,.01),Xt(.26,.04,.03,sn,0,-.48,.05,.01),Xt(.16,.04,.03,sn,-.05,-.6,.05,.01));return i.add(s),[s,n]});return[i,n=>{let s=Math.sin(n*1.4)*.2;t.rotation.z=s,e.forEach(([r,a])=>r.position.set(Math.cos(s)*1.08*a,.8+Math.sin(s)*1.08*a,0))}]},aparat(){let i=new ie;i.add(Xt(2.1,1.3,.7,yi,0,-.1,0,.16),Xt(2.12,.42,.72,sn,0,-.18,0,.1),Xt(.8,.34,.5,sn,0,.66,0,.1),Re(.14,.14,.14,Kn,.72,.6,0));let t=new ie;t.rotation.x=Math.PI/2,t.position.set(0,-.12,.45),t.add(Re(.56,.6,.35,Dg,0,0,0),Re(.46,.5,.3,In,0,.18,0),Re(.37,.37,.05,he("#0f6a5e",{metalness:.6,roughness:.05}),0,.33,0),cs(new Cn(.07,16,16),yi,-.13,.36,-.13));let e=he("#ffffff",{emissive:"#ffffff",emissiveIntensity:0});i.add(t,Xt(.36,.2,.06,e,0,.67,.25));let n=new fn("#d8fff3",0,8);return n.position.set(0,.8,1.8),i.add(n),[i,s=>{t.position.z=.45+Math.max(0,Math.sin(s*1.6))*.22;let r=s%3<.16?1:0;e.emissiveIntensity=r*3,n.intensity=r*30}]},klucz(){let i=new ie;i.add(cs(new mi(.5,.16,20,48),In,0,.72,0),Xt(.24,1.6,.22,In,0,-.5,0,.09),Xt(.46,.2,.2,In,.28,-.82,0,.05),Xt(.34,.2,.2,In,.22,-1.15,0,.05));let t=new ie;t.position.set(0,.28,.02);let e=Xs(.4);e.position.set(-.62,-.62,.1),t.add(e);let n=Re(.03,.03,.62,Kn,-.3,-.16,.05);return n.rotation.z=-1.05,t.add(n),i.add(t),i.rotation.z=-.35,[i,s=>{t.rotation.z=Math.sin(s*2.4)*.16}]},dom(){let i=Xs(1.08);return[i,t=>{i.userData.okno.emissiveIntensity=.5+Math.sin(t*2)*.45}]},bank(){let i=new ie;i.add(Xt(2.2,.18,1.2,sn,0,-.95,0),Xt(1.95,.16,1.05,Kn,0,-.78,0),Xt(2.05,.18,1.1,sn,0,.32,0)),[-.7,-.235,.235,.7].forEach(s=>i.add(Re(.12,.14,.98,yi,s,-.22,.3))),i.add(Xt(1.6,.96,.4,Kn,0,-.22,-.25));let t=qs([[-1.1,0],[1.1,0],[0,.62]],.95,yi);t.position.y=.44,i.add(t);let e=Re(.27,.27,.09,In,0,0,0);e.rotation.x=Math.PI/2;let n=new ie;return n.add(e),n.position.set(.95,.95,.6),i.add(n),[i,s=>{n.rotation.y=s*3,n.position.y=1+Math.sin(s*2.2)*.12}]}}});var ou,au=we(()=>{ou="data:image/webp;base64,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"});var cu,lu=we(()=>{cu='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" version="1.1" viewBox="69.75 39.25 2074.75 489.25">%0D%0A<defs>%0D%0A<clipPath id="clip_1">%0D%0A<path transform="matrix(1,0,0,-1,0,566.929)" d="M0 566.929H2267.717V0H0Z"/>%0D%0A</clipPath>%0D%0A<path id="font_2_30" d="M.15899658 0C.1303304 0 .10699463 .008666992 .08898926 .026000977 .07099406 .04333496 .06199646 .06599935 .06199646 .09399414V.69999697H.41000367C.4733378 .69999697 .5241699 .68499758 .5625 .6549988 .6008301 .625 .6199951 .58466598 .6199951 .5339966V.48399354C.6199951 .46200053 .6144969 .44100444 .60350039 .42100526 .59250387 .40100608 .57700607 .38466899 .55700686 .37199403V.3710022C.58899948 .35967 .61482748 .34133403 .63449099 .31599427 .6541646 .29066468 .66400149 .2623342 .66400149 .23100281V.17900086C.66400149 .1243337 .64416506 .080830898 .6044922 .04849243 .5648295 .016164145 .5113322 0 .44400025 0H.15899658M.41000367 .41000367C.43133546 .41000367 .44866435 .4168345 .46199037 .43049623 .47532655 .4441681 .48199464 .4623362 .48199464 .4850006V.5189972C.48199464 .53766378 .47499595 .5524953 .46099855 .5634918 .44700114 .5744985 .42833457 .58000186 .40499879 .58000186H.19999695V.41000367H.41000367M.43400575 .11999512C.46333314 .11999512 .48599754 .12582906 .5019989 .13749695 .5180003 .14916484 .526001 .16566468 .526001 .18699646V.23100281C.526001 .2503306 .5189972 .2659963 .5049896 .27799989 .49099223 .29000346 .47233073 .29600526 .44900514 .29600526H.19999695V.11999512H.43400575Z"/>%0D%0A<path id="font_2_74" d="M.072006229 .69999697H.21000672V0H.072006229V.69999697Z"/>%0D%0A<path id="font_2_165" d="M.30599977-.0079956059C.256663-.0079956059 .21332805 .0025024415 .17599488 .023498536 .1386617 .04449463 .10965983 .07399496 .08898926 .11199951 .06832886 .15000408 .057998659 .19400533 .057998659 .2440033V.69999697H.19599915V.2480011C.19599915 .20800273 .20616658 .17566936 .22650147 .15100098 .24683635 .1263326 .27333579 .11399841 .30599977 .11399841H.41200257C.44533793 .11399841 .47233583 .1263326 .49299623 .15100098 .5136668 .17566936 .5240021 .20800273 .5240021 .2480011V.69999697H.66200259V.2440033C.66200259 .19400533 .6516673 .15000408 .6309967 .11199951 .6103363 .07399496 .58100387 .04449463 .54299929 .023498536 .5049947 .0025024415 .46132914-.0079956059 .41200257-.0079956059H.30599977Z"/>%0D%0A<path id="font_2_141" d="M.06199646 .69999697H.43400575C.49466453 .69999697 .5434926 .683665 .5804901 .651001 .61749777 .618337 .6360016 .5753377 .6360016 .5220032V.45199586C.6360016 .41732789 .62616476 .38716126 .6064911 .36149598 .5868276 .3358307 .5583293 .31632997 .5209961 .30299378V.30099488C.5423279 .28699748 .558492 .2709961 .5694885 .25299073 .5804952 .23499553 .59133407 .20999654 .602005 .17799378L.65800479 0H.5149994L.46200563 .16600037C.45333863 .19466655 .44133506 .21599834 .42599488 .22999573 .4106649 .2440033 .3916677 .25100709 .3690033 .25100709H.19999695V0H.06199646V.69999697M.40800477 .36999513C.43599955 .36999513 .45799766 .37749229 .47399903 .39248658 .4900004 .40749107 .4980011 .42699687 .4980011 .45100404V.51600649C.4980011 .5353343 .4919993 .5508321 .47999574 .5625 .46800233 .5741679 .452006 .58000186 .43200685 .58000186H.19999695V.36999513H.40800477Z"/>%0D%0A<path id="font_2_112" d="M.30900575-.0079956059C.2563324-.0079956059 .20982869 .003168742 .16949463 .025497437 .12916057 .047836305 .097829189 .07916769 .07550049 .11949158 .053171796 .15982564 .042007448 .20665996 .042007448 .2599945V.44000245C.042007448 .493337 .053171796 .5401713 .07550049 .5805054 .097829189 .6208394 .12916057 .65217086 .16949463 .6744995 .20982869 .6968282 .2563324 .70799258 .30900575 .70799258H.4149933C.46766664 .70799258 .51417037 .6968282 .5545044 .6744995 .59483847 .65217086 .62616989 .6208394 .64849856 .5805054 .6708374 .5401713 .68200686 .493337 .68200686 .44000245V.2599945C.68200686 .20665996 .6708374 .15982564 .64849856 .11949158 .62616989 .07916769 .59483847 .047836305 .5545044 .025497437 .51417037 .003168742 .46766664-.0079956059 .4149933-.0079956059H.30900575M.4149933 .11399841C.45366923 .11399841 .48483787 .1279958 .50849917 .1559906 .5321706 .18399556 .54400637 .22066753 .54400637 .26600648V.43400575C.54400637 .4793345 .5321706 .5159963 .50849917 .5439911 .48483787 .57199606 .45366923 .58599856 .4149933 .58599856H.30900575C.27033998 .58599856 .23917134 .57199606 .21549988 .5439911 .19182842 .5159963 .17999268 .4793345 .17999268 .43400575V.26600648C.17999268 .22066753 .19182842 .18399556 .21549988 .1559906 .23917134 .1279958 .27033998 .11399841 .30900575 .11399841H.4149933Z"/>%0D%0A<path id="font_3_103" d="M.08000183 .69999697H.1499939L.5379944 .117004398V.69999697H.6100006V0H.5399933L.1519928 .57899478V0H.08000183V.69999697Z"/>%0D%0A<path id="font_3_74" d="M.08999634 .69999697H.16400147V0H.08999634V.69999697Z"/>%0D%0A<path id="font_3_43" d="M.14500427 0C.1243337 0 .10833231 .005833944 .09700012 .017501831 .08566793 .029169718 .08000183 .045333864 .08000183 .06599426V.69999697H.55000308V.6360016H.15400696V.3899994H.5200043V.32600404H.15400696V.06399536H.55000308V0H.14500427Z"/>%0D%0A<path id="font_3_141" d="M.08000183 .69999697H.41999818C.47132875 .69999697 .5124919 .68549606 .54348757 .65649417 .5744934 .62750247 .58999636 .5893402 .58999636 .54200747V.46899415C.58999636 .43366496 .5786641 .40250144 .55599978 .37550355 .5333354 .34850566 .5030009 .32933555 .46499635 .31799317V.31700135C.4849955 .30633036 .50316366 .289327 .51950076 .2659912 .5358378 .2426656 .54833987 .21633403 .55700686 .18699646L.6119995 0H.5359955L.4810028 .18699646C.47166444 .21966045 .4554952 .24599202 .43249513 .2659912 .40949504 .28600059 .38432823 .29600526 .35699464 .29600526H.15400696V0H.08000183V.69999697M.3939972 .3619995C.43066917 .3619995 .46016947 .37183128 .48249818 .39149476 .50483706 .41116844 .51600649 .43700157 .51600649 .46899415V.54600527C.51600649 .5726674 .5070038 .5939992 .4889984 .6100006 .4710032 .626002 .44733683 .6340027 .41799928 .6340027H.15400696V.3619995H.3939972Z"/>%0D%0A<path id="font_3_165" d="M.29200746-.0079956059C.2493337-.0079956059 .21166484 .0015004476 .17900086 .020492554 .14633687 .03949483 .1210022 .0664978 .102996829 .101501468 .085001628 .13650513 .07600403 .17667134 .07600403 .22200012V.69999697H.1499939V.22000122C.1499939 .17133586 .16299439 .13216655 .18899536 .102493289 .21499634 .0728302 .2493337 .057998659 .29200746 .057998659H.3999939C.44266764 .057998659 .477005 .0728302 .503006 .102493289 .52900698 .13216655 .54200747 .17133586 .54200747 .22000122V.69999697H.6159973V.22200012C.6159973 .17667134 .6069946 .13650513 .58898928 .101501468 .5709941 .0664978 .5456645 .03949483 .5130005 .020492554 .48033653 .0015004476 .44266764-.0079956059 .3999939-.0079956059H.29200746Z"/>%0D%0A<path id="font_3_31" d="M.28700257-.0079956059C.242335-.0079956059 .20283509 .002670288 .16850281 .024002076 .13417053 .045333864 .10750326 .075164798 .08850098 .11349487 .069498699 .15183513 .05999756 .19600423 .05999756 .2460022V.45399476C.05999756 .50400289 .069498699 .54833987 .08850098 .5870056 .10750326 .6256714 .13450115 .6555023 .16949463 .6764984 .20449829 .6974945 .2450002 .70799258 .29100038 .70799258H.39700318C.44033814 .70799258 .47850547 .69865927 .5115051 .6799927 .5445048 .6613261 .5701701 .6349945 .588501 .6009979 .60683187 .56700137 .6159973 .5279999 .6159973 .48399354H.54400637C.54400637 .5313263 .5305023 .5694936 .50349429 .5984955 .47649638 .6274974 .44099937 .6419983 .39700318 .6419983H.29100038C.2436676 .6419983 .20566814 .62483218 .17700196 .5904999 .14833577 .5561676 .13400269 .5106659 .13400269 .45399476V.2460022C.13400269 .18933106 .14800008 .14382935 .17599488 .10949707 .20399983 .075164798 .2410024 .057998659 .28700257 .057998659H.39500428C.44033305 .057998659 .47683207 .07400004 .50450137 .10600281 .5321706 .13800557 .54600527 .18000286 .54600527 .23199463H.6179962C.6179962 .18466187 .6086629 .14282735 .58999636 .10649109 .5713298 .070165 .54516097 .04200236 .51148989 .022003174 .47782899 .0020039876 .43900047-.0079956059 .39500428-.0079956059H.28700257Z"/>%0D%0A<path id="font_3_69" d="M.08000183 .69999697H.15400696V.3860016H.5399933V.69999697H.6139984V0H.5399933V.32000733H.15400696V0H.08000183V.69999697Z"/>%0D%0A<path id="font_3_112" d="M.29400636-.0079956059C.24800618-.0079956059 .20733643 .0023345948 .17199707 .022994996 .13666789 .04366557 .109166469 .07299805 .0894928 .11099243 .06982931 .148997 .05999756 .19299825 .05999756 .24299622V.45700074C.05999756 .5069987 .06982931 .5509949 .0894928 .58898928 .109166469 .62699386 .13666789 .6563263 .17199707 .6769867 .20733643 .6976573 .24833679 .70799258 .29499818 .70799258H.40100099C.44766236 .70799258 .48865763 .6976573 .5239868 .6769867 .5593262 .6563263 .5868276 .62699386 .6064911 .58898928 .62616476 .5509949 .6360016 .5069987 .6360016 .45700074V.24299622C.6360016 .19299825 .62616476 .14916484 .6064911 .11149597 .5868276 .07382711 .5591634 .04449463 .52349856 .023498536 .48783366 .0025024415 .44700114-.0079956059 .40100099-.0079956059H.29400636M.39900209 .057998659C.44766746 .057998659 .4869995 .07499695 .5169983 .10899353 .5469971 .14300029 .56199648 .18766785 .56199648 .24299622V.45700074C.56199648 .5123291 .5469971 .5569916 .5169983 .59098818 .4869995 .62499496 .44766746 .6419983 .39900209 .6419983H.29699708C.24833171 .6419983 .20899964 .62499496 .17900086 .59098818 .14900208 .5569916 .13400269 .5123291 .13400269 .45700074V.24299622C.13400269 .18766785 .14883423 .14300029 .17849732 .10899353 .20817058 .07499695 .24733989 .057998659 .29600526 .057998659H.39900209Z"/>%0D%0A<path id="font_3_101" d="M.08000183 .69999697H.15100098L.40100099 .23500061 .6439972 .69999697H.71499636V0H.6419983V.56199648L.44000245 .17799378C.43266807 .16466777 .42633058 .15550232 .42099 .15049744 .41565959 .14550273 .40966288 .14300537 .40299989 .14300537H.3809967L.15299988 .56199648V0H.08000183V.69999697Z"/>%0D%0A<path id="font_3_149" d="M.2590027-.0079956059C.21900432-.0079956059 .18367005 .00050354006 .15299988 .017501831 .12232971 .034500123 .09849548 .058497114 .08149719 .0894928 .0644989 .12049866 .055999757 .15633647 .055999757 .19700623H.12800598C.12800598 .15566509 .14017232 .122161868 .164505 .09649658 .18883769 .0708313 .22100322 .057998659 .2610016 .057998659H.37199403C.41133119 .057998659 .44299827 .06682841 .46699525 .084487918 .4910024 .10215759 .503006 .12533061 .503006 .15400696V.21800232C.503006 .2406667 .49417115 .2599996 .47650147 .27600099 .4588318 .29200236 .43466697 .30233766 .40400697 .30700685L.22399903 .33700563C.17332967 .3456726 .13399251 .36367289 .10598755 .39100648 .07799276 .41834007 .06399536 .45267234 .06399536 .4940033V.54800418C.06399536 .5966695 .08216349 .63549807 .118499759 .66448977 .15483602 .69349166 .20300293 .70799258 .2630005 .70799258H.37600709C.43266807 .70799258 .47833253 .6908264 .5130005 .65649417 .54766848 .62216189 .56500247 .57699587 .56500247 .5209961H.49299623C.49299623 .55766806 .48233033 .58700057 .46099855 .60899356 .43966676 .6309967 .41133628 .6419983 .37600709 .6419983H.2630005C.22499593 .6419983 .19466146 .63349917 .17199707 .61650088 .14933269 .59950259 .13800049 .57667037 .13800049 .54800418V.4940033C.13800049 .4706675 .14649964 .45099894 .16349793 .43499757 .18049622 .41899619 .20399475 .4083303 .23399353 .40299989L.41299439 .37199403C.46499635 .3626658 .5053304 .34483338 .5339966 .3184967 .5626628 .2921702 .57699587 .2586721 .57699587 .21800232V.15400696C.57699587 .10533142 .5583293 .06616211 .5209961 .036499025 .48366294 .0068359377 .43466188-.0079956059 .37399293-.0079956059H.2590027M.36999513 .9331665H.45199586L.35299684 .7811737H.2869873L.36999513 .9331665Z"/>%0D%0A<clipPath id="clip_4">%0D%0A<path transform="matrix(1,0,0,-1,0,566.929)" d="M0 566.929H2267.717V0H0Z"/>%0D%0A</clipPath>%0D%0A<clipPath id="clip_5">%0D%0A<path transform="matrix(1,0,0,-1,0,566.929)" d="M0 566.929H2267.717V0H0Z"/>%0D%0A</clipPath>%0D%0A</defs>%0D%0A<g inkscape:groupmode="layer" inkscape:label="Warstwa 1">%0D%0A<g clip-path="url(%23clip_1)">%0D%0A<use data-text="B" xlink:href="%23font_2_30" transform="matrix(306.5649,0,0,-306.5649,688.5024,294.58534)" fill="%23ffffff"/>%0D%0A<use data-text="I" xlink:href="%23font_2_74" transform="matrix(306.5649,0,0,-306.5649,900.03219,294.58534)" fill="%23ffffff"/>%0D%0A<use data-text="U" xlink:href="%23font_2_165" transform="matrix(306.5649,0,0,-306.5649,986.48348,294.58534)" fill="%23ffffff"/>%0D%0A<use data-text="R" xlink:href="%23font_2_141" transform="matrix(306.5649,0,0,-306.5649,1207.2102,294.58534)" fill="%23ffffff"/>%0D%0A<use data-text="O" xlink:href="%23font_2_112" transform="matrix(306.5649,0,0,-306.5649,1413.835,294.58534)" fill="%23ffffff"/>%0D%0A<path transform="matrix(1,0,0,-1,737.2461,294.58534)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H87.371C108.012 0 124.413 4.953 136.575 14.868 148.732 24.779 154.815 38.115 154.815 54.875V70.816C154.815 80.42 151.798 89.105 145.772 96.875 139.741 104.639 131.823 110.258 122.013 113.735V114.042C128.145 117.922 132.896 122.933 136.268 129.064 139.641 135.195 141.327 141.633 141.327 148.377V163.706C141.327 179.235 135.449 191.603 123.699 200.8 111.944 209.997 96.362 214.595 76.948 214.595H-29.737V28.817C-29.737 20.233-26.978 13.283-21.459 7.971-15.941 2.653-8.79 0 0 0ZM12.569 125.691V177.808H75.415C82.567 177.808 88.291 176.122 92.583 172.75 96.875 169.377 99.021 164.827 99.021 159.107V148.684C99.021 141.733 96.975 136.163 92.889 131.976 88.799 127.785 83.486 125.691 76.948 125.691H12.569ZM12.569 36.788V90.743H88.904C96.056 90.743 101.78 88.904 106.072 85.225 110.364 81.546 112.509 76.742 112.509 70.816V57.328C112.509 50.784 110.057 45.726 105.152 42.153 100.247 38.575 93.296 36.788 84.306 36.788H12.569Z"/>%0D%0A<path transform="matrix(1,0,0,-1,0,566.929)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M922.101 272.344H964.407V486.939H922.101Z"/>%0D%0A<path transform="matrix(1,0,0,-1,1080.2881,297.0374)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H32.496C47.618 0 61.006 3.219 72.655 9.656 84.305 16.094 93.296 25.138 99.634 36.788 105.966 48.437 109.137 61.926 109.137 77.254V217.047H66.831V78.48C66.831 66.218 63.66 56.302 57.327 48.744 50.99 41.18 42.713 37.4 32.496 37.4H0C-10.016 37.4-18.14 41.18-24.372 48.744-30.609 56.302-33.722 66.218-33.722 78.48V217.047H-76.028V77.254C-76.028 61.926-72.862 48.437-66.525 36.788-60.192 25.138-51.302 16.094-39.854 9.656-28.41 3.219-15.127 0 0 0Z"/>%0D%0A<path transform="matrix(1,0,0,-1,1226.208,294.58534)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H42.306V76.948H94.115C101.062 76.948 106.886 74.802 111.59 70.51 116.289 66.218 119.968 59.675 122.626 50.89L138.874 0H182.713L165.545 54.568C162.273 64.378 158.954 72.043 155.582 77.561 152.21 83.079 147.252 87.984 140.714 92.276V92.889C152.157 96.975 160.895 102.953 166.925 110.823 172.951 118.688 175.969 127.938 175.969 138.567V160.027C175.969 176.375 170.297 189.558 158.954 199.574 147.611 209.585 132.638 214.595 114.042 214.595H0V0ZM42.306 113.429V177.808H113.43C119.561 177.808 124.466 176.016 128.145 172.443 131.823 168.865 133.662 164.113 133.662 158.187V138.261C133.662 130.903 131.21 124.925 126.305 120.327 121.399 115.728 114.655 113.429 106.071 113.429H42.306Z"/>%0D%0A<path transform="matrix(1,0,0,-1,1508.5537,297.0374)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H32.496C48.639 0 62.894 3.42 75.262 10.27 87.625 17.115 97.229 26.719 104.079 39.086 110.924 51.45 114.349 65.806 114.349 82.159V137.341C114.349 153.689 110.924 168.045 104.079 180.413 97.229 192.776 87.625 202.38 75.262 209.23 62.894 216.075 48.639 219.5 32.496 219.5H0C-16.147 219.5-30.402 216.075-42.766 209.23-55.134 202.38-64.738 192.776-71.583 180.413-78.433 168.045-81.853 153.689-81.853 137.341V82.159C-81.853 65.806-78.433 51.45-71.583 39.086-64.738 26.719-55.134 17.115-42.766 10.27-30.402 3.42-16.147 0 0 0ZM0 37.4C-11.855 37.4-21.411 41.692-28.664 50.276-35.921 58.86-39.547 70.098-39.547 83.999V135.501C-39.547 149.397-35.921 160.64-28.664 169.224-21.411 177.807-11.855 182.099 0 182.099H32.496C44.347 182.099 53.902 177.807 61.16 169.224 68.412 160.64 72.043 149.397 72.043 135.501V83.999C72.043 70.098 68.412 58.86 61.16 50.276 53.902 41.692 44.347 37.4 32.496 37.4H0Z"/>%0D%0A<use data-text="N" xlink:href="%23font_3_103" transform="matrix(184.7432,0,0,-184.7432,688.5024,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="I" xlink:href="%23font_3_74" transform="matrix(184.7432,0,0,-184.7432,815.9752,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="E" xlink:href="%23font_3_43" transform="matrix(184.7432,0,0,-184.7432,862.9,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="R" xlink:href="%23font_3_141" transform="matrix(184.7432,0,0,-184.7432,973.746,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="U" xlink:href="%23font_3_165" transform="matrix(184.7432,0,0,-184.7432,1093.8291,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="C" xlink:href="%23font_3_31" transform="matrix(184.7432,0,0,-184.7432,1221.6714,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="H" xlink:href="%23font_3_69" transform="matrix(184.7432,0,0,-184.7432,1343.6019,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="O" xlink:href="%23font_3_112" transform="matrix(184.7432,0,0,-184.7432,1471.8137,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="M" xlink:href="%23font_3_101" transform="matrix(184.7432,0,0,-184.7432,1600.395,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="O" xlink:href="%23font_3_112" transform="matrix(184.7432,0,0,-184.7432,1747.2659,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="&%23x015a;" xlink:href="%23font_3_149" transform="matrix(184.7432,0,0,-184.7432,1875.8472,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="C" xlink:href="%23font_3_31" transform="matrix(184.7432,0,0,-184.7432,1991.6812,483.82264)" fill="%23ffffff"/>%0D%0A<use data-text="I" xlink:href="%23font_3_74" transform="matrix(184.7432,0,0,-184.7432,2113.6116,483.82264)" fill="%23ffffff"/>%0D%0A</g>%0D%0A<path transform="matrix(1,0,0,-1,703.2817,483.82264)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H13.302V106.966L84.982 0H97.914V129.32H84.612V21.615L12.932 129.32H0V0Z"/>%0D%0A<path transform="matrix(1,0,0,-1,0,566.929)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M832.6 83.106H846.271V212.42601H832.6Z"/>%0D%0A<g clip-path="url(%23clip_4)">%0D%0A<path transform="matrix(1,0,0,-1,889.6851,483.82264)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H74.821V11.823H1.663V60.227H69.279V72.05H1.663V117.497H74.821V129.32H-12.008V12.193C-12.008 8.374-10.963 5.387-8.868 3.233-6.775 1.077-3.819 0 0 0Z"/>%0D%0A<path transform="matrix(1,0,0,-1,988.5205,483.82264)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H13.671V54.684H51.174C56.223 54.684 60.873 52.837 65.122 49.142 69.371 45.447 72.356 40.58 74.082 34.547L84.243 0H98.284L88.123 34.547C86.521 39.965 84.211 44.829 81.195 49.142 78.175 53.451 74.821 56.592 71.126 58.563V58.748C78.146 60.841 83.75 64.383 87.938 69.371 92.124 74.359 94.219 80.115 94.219 86.645V100.131C94.219 108.874 91.355 115.927 85.628 121.284 79.901 126.642 72.295 129.32 62.813 129.32H0V0ZM13.671 66.877V117.127H62.443C67.861 117.127 72.235 115.649 75.56 112.693 78.886 109.737 80.548 105.794 80.548 100.87V86.645C80.548 80.732 78.484 75.958 74.359 72.327 70.231 68.692 64.782 66.877 58.009 66.877H13.671Z"/>%0D%0A<path transform="matrix(1,0,0,-1,1147.7686,485.3001)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H19.952C27.832 0 34.792 1.755 40.828 5.265 46.861 8.774 51.543 13.763 54.868 20.229 58.193 26.695 59.856 34.113 59.856 42.49V130.798H46.186V42.121C46.186 33.129 43.784 25.893 38.98 20.414 34.177 14.932 27.832 12.192 19.952 12.192H0C-7.884 12.192-14.226 14.932-19.029 20.414-23.832 25.893-26.234 33.129-26.234 42.121V130.798H-39.905V42.49C-39.905 34.113-38.242 26.695-34.917 20.229-31.591 13.763-26.912 8.774-20.876 5.265-14.843 1.755-7.884 0 0 0Z"/>%0D%0A<path transform="matrix(1,0,0,-1,1274.6846,485.3001)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H19.952C28.081 0 35.254 1.847 41.475 5.542 47.692 9.236 52.527 14.438 55.977 21.152 59.424 27.864 61.149 35.592 61.149 44.338H47.849C47.849 34.731 45.291 26.972 40.182 21.061 35.069 15.148 28.326 12.192 19.952 12.192H0C-8.498 12.192-15.334 15.362-20.507 21.707-25.68 28.049-28.266 36.455-28.266 46.925V85.351C-28.266 95.817-25.619 104.224-20.322 110.568-15.028 116.91-8.008 120.083 .739 120.083H20.321C28.45 120.083 35.009 117.404 39.997 112.046 44.984 106.688 47.479 99.637 47.479 90.894H60.78C60.78 99.021 59.086 106.227 55.7 112.508 52.311 118.789 47.571 123.653 41.475 127.103 35.378 130.55 28.326 132.275 20.321 132.275H.739C-7.76 132.275-15.241 130.336-21.707 126.456-28.174 122.577-33.161 117.063-36.672 109.922-40.182 102.777-41.937 94.588-41.937 85.351V46.925C-41.937 37.688-40.182 29.526-36.672 22.446-33.161 15.362-28.237 9.852-21.893 5.911-15.551 1.969-8.253 0 0 0Z"/>%0D%0A<path transform="matrix(1,0,0,-1,1358.3711,483.82264)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H13.671V59.118H84.982V0H98.653V129.32H84.982V71.311H13.671V129.32H0V0Z"/>%0D%0A<path transform="matrix(1,0,0,-1,1526.1152,485.3001)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H19.768C28.266 0 35.809 1.939 42.398 5.819 48.986 9.698 54.098 15.117 57.732 22.076 61.363 29.033 63.183 37.133 63.183 46.37V85.905C63.183 95.143 61.363 103.271 57.732 110.291 54.098 117.312 49.018 122.729 42.491 126.549 35.962 130.365 28.387 132.275 19.768 132.275H.185C-8.438 132.275-16.012 130.365-22.539 126.549-29.068 122.729-34.148 117.312-37.78 110.291-41.414 103.271-43.229 95.143-43.229 85.905V46.37C-43.229 37.133-41.414 29.004-37.78 21.984-34.148 14.964-29.068 9.543-22.539 5.727-16.012 1.907-8.498 0 0 0ZM.369 12.192C-8.622 12.192-15.859 15.333-21.338 21.614-26.819 27.896-29.559 36.146-29.559 46.37V85.905C-29.559 96.127-26.788 104.38-21.245 110.661-15.703 116.942-8.438 120.083 .555 120.083H19.398C28.387 120.083 35.655 116.942 41.198 110.661 46.74 104.38 49.511 96.127 49.511 85.905V46.37C49.511 36.146 46.74 27.896 41.198 21.614 35.655 15.333 28.387 12.192 19.398 12.192H.369Z"/>%0D%0A<path transform="matrix(1,0,0,-1,1615.1611,483.82264)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H13.486V103.825L55.607 26.418H59.672C60.902 26.418 62.011 26.88 62.998 27.804 63.981 28.728 65.151 30.419 66.508 32.885L103.826 103.825V0H117.313V129.32H104.195L59.303 43.415 13.117 129.32H0V0Z"/>%0D%0A<path transform="matrix(1,0,0,-1,1801.5664,485.3001)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H19.768C28.266 0 35.809 1.939 42.398 5.819 48.986 9.698 54.098 15.117 57.732 22.076 61.363 29.033 63.183 37.133 63.183 46.37V85.905C63.183 95.143 61.363 103.271 57.732 110.291 54.098 117.312 49.018 122.729 42.491 126.549 35.962 130.365 28.387 132.275 19.768 132.275H.185C-8.438 132.275-16.012 130.365-22.539 126.549-29.068 122.729-34.148 117.312-37.78 110.291-41.414 103.271-43.229 95.143-43.229 85.905V46.37C-43.229 37.133-41.414 29.004-37.78 21.984-34.148 14.964-29.068 9.543-22.539 5.727-16.012 1.907-8.498 0 0 0ZM.369 12.192C-8.622 12.192-15.859 15.333-21.338 21.614-26.819 27.896-29.559 36.146-29.559 46.37V85.905C-29.559 96.127-26.788 104.38-21.245 110.661-15.703 116.942-8.438 120.083 .555 120.083H19.398C28.387 120.083 35.655 116.942 41.198 110.661 46.74 104.38 49.511 96.127 49.511 85.905V46.37C49.511 36.146 46.74 27.896 41.198 21.614 35.655 15.333 28.387 12.192 19.398 12.192H.369Z"/>%0D%0A<path transform="matrix(1,0,0,-1,1923.6817,485.3001)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H21.245C32.451 0 41.504 2.739 48.402 8.221 55.299 13.699 58.748 20.937 58.748 29.928V41.752C58.748 49.263 56.099 55.451 50.805 60.318 45.507 65.183 38.057 68.476 28.45 70.202L-4.619 75.929C-10.161 76.913-14.503 78.885-17.644 81.841-20.784 84.797-22.354 88.428-22.354 92.74V102.717C-22.354 108.011-20.262 112.231-16.073 115.372-11.888 118.513-6.281 120.083 .739 120.083H21.615C28.142 120.083 33.375 118.051 37.318 113.986 41.258 109.922 43.229 104.501 43.229 97.729H56.531C56.531 108.074 53.327 116.417 46.925 122.762 40.52 129.104 32.082 132.275 21.615 132.275H.739C-10.346 132.275-19.245 129.597-25.957 124.239-32.671 118.882-36.025 111.706-36.025 102.717V92.74C-36.025 85.103-33.438 78.761-28.266 73.712-23.093 68.66-15.827 65.335-6.466 63.736L26.788 58.193C32.451 57.331 36.917 55.423 40.182 52.467 43.443 49.511 45.077 45.938 45.077 41.752V29.928C45.077 24.631 42.86 20.351 38.427 17.088 33.992 13.823 28.142 12.192 20.876 12.192H.369C-7.021 12.192-12.964 14.563-17.458 19.306-21.956 24.045-24.201 30.234-24.201 37.872H-37.503C-37.503 30.358-35.933 23.739-32.792 18.012-29.651 12.285-25.249 7.852-19.583 4.711-13.919 1.57-7.39 0 0 0ZM5.173 145.762H17.365L35.655 173.843H20.506L5.173 145.762Z"/>%0D%0A<path transform="matrix(1,0,0,-1,2044.6885,485.3001)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H19.952C28.081 0 35.254 1.847 41.475 5.542 47.692 9.236 52.527 14.438 55.977 21.152 59.424 27.864 61.149 35.592 61.149 44.338H47.849C47.849 34.731 45.291 26.972 40.182 21.061 35.069 15.148 28.326 12.192 19.952 12.192H0C-8.498 12.192-15.334 15.362-20.507 21.707-25.68 28.049-28.266 36.455-28.266 46.925V85.351C-28.266 95.817-25.619 104.224-20.322 110.568-15.028 116.91-8.008 120.083 .739 120.083H20.321C28.45 120.083 35.009 117.404 39.997 112.046 44.984 106.688 47.479 99.637 47.479 90.894H60.78C60.78 99.021 59.086 106.227 55.7 112.508 52.311 118.789 47.571 123.653 41.475 127.103 35.378 130.55 28.326 132.275 20.321 132.275H.739C-7.76 132.275-15.241 130.336-21.707 126.456-28.174 122.577-33.161 117.063-36.672 109.922-40.182 102.777-41.937 94.588-41.937 85.351V46.925C-41.937 37.688-40.182 29.526-36.672 22.446-33.161 15.362-28.237 9.852-21.893 5.911-15.551 1.969-8.253 0 0 0Z"/>%0D%0A<path transform="matrix(1,0,0,-1,0,566.929)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M2130.222 83.106H2143.8929V212.42601H2130.222Z"/>%0D%0A</g>%0D%0A<path transform="matrix(1,0,0,-1,0,566.929)" d="M565.441 67.136H98.96997V499.15998H565.441ZM70.263 39.147H594.146V527.148H70.263Z" fill="%23ffffff"/>%0D%0A<path transform="matrix(1,0,0,-1,0,566.929)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M565.441 67.136H98.96997V499.15998H565.441ZM70.263 39.147H594.146V527.148H70.263Z"/>%0D%0A<g clip-path="url(%23clip_5)">%0D%0A<path transform="matrix(1,0,0,-1,525.2601,448.5115)" d="M0 0H-41.638V243.516C-42.195 243.771-42.753 244.026-43.311 244.281-72.8 195.848-102.29 147.414-132.249 98.21-133.821 100.663-135.127 102.631-136.369 104.646-166.238 153.146-196.294 201.507-225.875 250.219-239.06 271.93-256.633 282.848-280.513 282.134-299.697 281.561-318.909 281.851-338.102 282.198-341.006 282.251-344.471 283.971-346.663 286.156-359.936 299.385-372.915 312.972-386.111 326.562-383.772 328.884-383.483 329.422-383.195 329.422-345.015 329.369-306.815 330.088-268.661 328.937-236.252 327.959-211.083 311.282-193.004 281.365-174.391 250.564-155.325 220.095-136.444 189.49-135.301 187.638-134.043 185.872-132.406 183.416-130.656 186.042-129.166 188.133-127.814 190.326-100.38 234.814-72.908 279.274-45.627 323.876-42.996 328.177-40.289 330.008-35.499 329.84-23.854 329.431-12.189 329.707 0 329.707Z" fill="%23ffffff"/>%0D%0A<path transform="matrix(1,0,0,-1,525.2601,448.5115)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0H-41.638V243.516C-42.195 243.771-42.753 244.026-43.311 244.281-72.8 195.848-102.29 147.414-132.249 98.21-133.821 100.663-135.127 102.631-136.369 104.646-166.238 153.146-196.294 201.507-225.875 250.219-239.06 271.93-256.633 282.848-280.513 282.134-299.697 281.561-318.909 281.851-338.102 282.198-341.006 282.251-344.471 283.971-346.663 286.156-359.936 299.385-372.915 312.972-386.111 326.562-383.772 328.884-383.483 329.422-383.195 329.422-345.015 329.369-306.815 330.088-268.661 328.937-236.252 327.959-211.083 311.282-193.004 281.365-174.391 250.564-155.325 220.095-136.444 189.49-135.301 187.638-134.043 185.872-132.406 183.416-130.656 186.042-129.166 188.133-127.814 190.326-100.38 234.814-72.908 279.274-45.627 323.876-42.996 328.177-40.289 330.008-35.499 329.84-23.854 329.431-12.189 329.707 0 329.707V0Z"/>%0D%0A<path transform="matrix(1,0,0,-1,362.8915,448.8821)" d="M0 0C-18.935 0-36.199-.102-53.459 .163-55.12 .188-57.117 2.155-58.346 3.782-92.946 49.541-127.777 95.099-161.604 141.543-165.777 147.273-164.532 157.795-165.968 167.214-157.13 167.214-150.286 167.211-143.442 167.214-134.049 167.218-124.656 167.165-115.264 167.243-84.876 167.494-67.019 183.366-60.326 215.992-60.205 216.581-59.955 217.138-59.443 218.678-49.815 203.136-40.467 188.268-31.476 173.142-30.691 171.822-31.719 168.423-32.796 166.645-46.217 144.477-65.353 131.576-88.568 125.433-89.977 125.06-91.375 124.637-92.77 124.203-92.933 124.152-93.041 123.883-93.76 122.976-62.943 82.556-32.033 42.015 0 0" fill="%23ffffff"/>%0D%0A<path transform="matrix(1,0,0,-1,362.8915,448.8821)" stroke-width="1" stroke-linecap="butt" stroke-miterlimit="10" stroke-linejoin="miter" fill="none" stroke="none" d="M0 0C-18.935 0-36.199-.102-53.459 .163-55.12 .188-57.117 2.155-58.346 3.782-92.946 49.541-127.777 95.099-161.604 141.543-165.777 147.273-164.532 157.795-165.968 167.214-157.13 167.214-150.286 167.211-143.442 167.214-134.049 167.218-124.656 167.165-115.264 167.243-84.876 167.494-67.019 183.366-60.326 215.992-60.205 216.581-59.955 217.138-59.443 218.678-49.815 203.136-40.467 188.268-31.476 173.142-30.691 171.822-31.719 168.423-32.796 166.645-46.217 144.477-65.353 131.576-88.568 125.433-89.977 125.06-91.375 124.637-92.77 124.203-92.933 124.152-93.041 123.883-93.76 122.976-62.943 82.556-32.033 42.015 0 0Z"/>%0D%0A</g>%0D%0A</g>%0D%0A</svg>%0D%0A'});var Hg=_u(()=>{We();Yl();$h();Jh();jh();nu();ru();au();lu();var us=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),hu=(i,t,e)=>(i=us((i-t)/(e-t)),i*i*(3-2*i)),ue=(i,t,e)=>new A(i,t,e),hs=(i,t=1)=>new Rn({color:i,emissive:i,emissiveIntensity:t,roughness:.5}),Og=i=>{let t=new De,e=new Image;return e.onload=()=>{t.image=e,t.needsUpdate=!0},e.src=i,t.colorSpace=Le,t.anisotropy=8,t},fs=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t;let s=new Jr(n);return s.colorSpace=Le,s.anisotropy=8,e(n.getContext("2d"),i,t,s),s},uu=()=>fs(1024,320,(i,t,e,n)=>{let s=new Image;s.onload=()=>{let r=Math.min(t/s.width,e/s.height);i.drawImage(s,(t-s.width*r)/2,(e-s.height*r)/2,s.width*r,s.height*r),n.needsUpdate=!0},s.src=cu});function fu(i,t){let e=new ji({canvas:i,antialias:!0,alpha:!t,powerPreference:"high-performance"});e.toneMapping=vi,e.toneMappingExposure=1.1;let n=new qn;return n.environment=new Xn(e).fromScene(new as,.04).texture,n.environmentIntensity=.35,[e,n]}function du(){let i=new ie,t=he("#f7fffc",{roughness:.25});i.add(Re(.5,.5,.05,t,0,.03,0),Re(.3,.2,.36,t,0,.24,0),Re(.265,.265,.01,he("#4a2c17",{roughness:.15}),0,.42,0));let e=new Ot(new mi(.12,.035,12,24),t);e.position.set(.32,.25,0),i.add(e);let n=fs(64,64,r=>{let a=r.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,"rgba(255,255,255,.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=a,r.fillRect(0,0,64,64)}),s=[0,1,2,3,4].map(()=>{let r=new Us(new ts({map:n,transparent:!0,depthWrite:!1,opacity:0}));return i.add(r),r});return i.userData.ruch=r=>s.forEach((a,o)=>{let l=(r*.28+o/5)%1;a.position.set(Math.sin(l*5+o)*.1,.45+l*1.1,0),a.scale.setScalar(.25+l*.5),a.material.opacity=Math.sin(l*Math.PI)*.4}),i}var Kl;function Bg(i){let t=new ie,e=he(["#2c7463","#276a5a","#33806d"][i%3],{roughness:.55}),n=he("#d9efe7",{roughness:.45}),s=7.4,r=5+i*37%5*.55;t.add(Xt(s+1.4,.3,5.6,e,0,.15,.4),Xt(s+.8,.3,5,n,0,.45,.2),Xt(s-.4,r,3.4,e,0,.6+r/2,-.7));for(let h=0;h<5;h++)t.add(Re(.27,.33,r-.3,n,-s/2+.5+h*(s-1)/4,.6+r/2,1.7));t.add(Xt(s+.5,.95,4.9,e,0,.6+r+.35,0));let a=qs([[-s/2-.35,0],[s/2+.35,0],[0,1.75]],4.7,n);a.position.set(0,r+1.45,0),t.add(a);let o=hs("#9fe8d4",.85),l=hs("#ffe9a8",1.1);[-1.5,-.5,.5,1.5].forEach(h=>{Math.abs(h)>1&&t.add(Xt(.8,r*.5,.1,o,h*1.45,.9+r*.5,1.03,.02))}),t.add(Xt(1.5,r*.62,.1,l,0,.6+r*.31,1.04,.02)),Kl=Kl||fs(512,96,h=>{h.fillStyle="#e9fff7",h.font="800 76px Inter,Arial",h.textAlign="center",h.textBaseline="middle",h.letterSpacing="26px",h.fillText("BANK",268,52)});let c=new Ot(new tn(4.2,.79),new pe({map:Kl,transparent:!0}));return c.position.set(0,.6+r+.36,2.48),t.add(c),t}var zg=(i,t)=>fs(420,520,(e,n,s)=>{e.beginPath(),e.roundRect(4,4,n-8,s-8,44),e.fillStyle=t?"rgba(159,232,212,.96)":"rgba(18,74,60,.86)",e.fill(),e.lineWidth=4,e.strokeStyle=t?"#fff":"rgba(159,232,212,.65)",e.stroke();let r=t?"#061a14":"#eafff8";e.fillStyle=r,e.font="700 46px Inter,Arial",e.fillText("Oferta "+i,44,92),["Mar\u017Ca","Prowizja","Koszty"].forEach((a,o)=>{let l=180+o*112;e.fillStyle=r,e.globalAlpha=.8,e.font="500 32px Inter,Arial",e.fillText(a,44,l),e.globalAlpha=.22,e.beginPath(),e.roundRect(44,l+20,332,18,9),e.fill(),e.globalAlpha=1,e.fillStyle=t?"#094D47":"#9fe8d4",e.beginPath(),e.roundRect(44,l+20,332*[.45,.7,.55,.8,.35,.6][(i*2+o)%6],18,9),e.fill()})});function kg(i){let t=innerWidth<861,[e,n]=fu(i,!0);n.background=new Ut("#0a2b22"),n.fog=new Wr("#0a2b22",16,74);let s=new _e(46,1,.1,140);n.add(new Vs("#bff5e4","#06251c",1.1));let r=new Zn("#d9fff2",2.1);r.position.set(-8,16,14),n.add(r);let a=new Ot(new tn(200,220),he("#0c3a2e",{roughness:.32,metalness:.5}));a.rotation.x=-Math.PI/2,a.position.z=-60,n.add(a);let o=new Hs(200,100,"#2f8f77","#1b5e4d");o.position.set(0,.02,-60),o.material.transparent=!0,o.material.opacity=.4,n.add(o);let l=10,c=[],h=[];for(let F=0;F<l;F++){let q=F%2?1:-1,ot=Bg(F),j=-4-F*5.6;h.push(ot),ot.position.set(q*9.4,0,j),ot.rotation.y=-q*Math.PI/2*.78,n.add(ot),c.push(ue(q*5.4,.12,j+.6))}let u=new Yn([ue(0,.12,14),...c,ue(0,.12,-66)],!1,"catmullrom",.6),f=new Ot(new gi(u,500,.055,6),new pe({color:"#FCED2F"}));n.add(f);let p=new Ot(new Cn(.24,24,24),new pe({color:"#fffbd0"})),g=new fn("#FCED2F",26,12);p.add(g),n.add(p);let _=new ie;_.position.set(0,0,-72),n.add(_);let m=Xt(19,11,.4,he("#0f5a48",{roughness:.5}),0,5.4,-3.4,.2);_.add(m),_.add(Xt(19.6,.14,.2,hs("#9fe8d4",2.2),0,10.95,-3.1,.05),Xt(.14,11,.2,hs("#9fe8d4",2.2),-9.7,5.4,-3.1,.05),Xt(.14,11,.2,hs("#9fe8d4",2.2),9.7,5.4,-3.1,.05));let d=new Ot(new tn(6.4,2),new pe({map:uu(),transparent:!0,opacity:.95}));d.position.set(0,9.1,-3.1),t||_.add(d);let T=new Ot(new di(7.4,7.6,.24,80),he("#125344",{roughness:.3,metalness:.3}));T.position.y=.12,_.add(T);let S=new Ot(new mi(7.45,.05,8,120),new pe({color:"#9fe8d4"}));S.rotation.x=Math.PI/2,S.position.y=.26,_.add(S),_.add(Xt(5.4,.2,2,he("#f3fbf8",{roughness:.3}),0,2.3,1,.09),Xt(4.9,2.1,.22,he("#135D54",{roughness:.4}),0,1.2,1.75,.08),Xt(5.1,.05,.05,hs("#FCED2F",2),0,2.16,1.92,.02));let v=new Ot(new tn(4.35,4.35*1560/1059),new pe({map:Og(ou),transparent:!0,toneMapped:!1,fog:!1,color:"#f4f4f4"}));v.position.set(0,4.25,-.35),_.add(v);let N=new Us(new ts({map:fs(256,256,F=>{let q=F.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,"rgba(159,232,212,.85)"),q.addColorStop(1,"rgba(159,232,212,0)"),F.fillStyle=q,F.fillRect(0,0,256,256)}),transparent:!0,depthWrite:!1,opacity:.55,fog:!1}));N.scale.set(12,12,1),N.position.set(0,5.2,-2.6),_.add(N);let C=du();C.scale.setScalar(1.05),C.position.set(1.75,2.4,1.25),_.add(C);let I=new fn("#c9fff0",60,26);I.position.set(0,8,5),_.add(I);let P=[1,2,3,4].map(F=>{let q=new Ot(new tn(1.75,2.17),new pe({map:zg(F,F===3),transparent:!0,side:Ke,fog:!1,toneMapped:!1}));return _.add(q),q}),b=new Float32Array(900);for(let F=0;F<300;F++)b[F*3]=(Math.random()-.5)*34,b[F*3+1]=Math.random()*13,b[F*3+2]=14-Math.random()*86;let y=new $r(new ge().setAttribute("position",new Ue(b,3)),new Ds({map:fs(32,32,F=>{F.fillStyle="#fff",F.beginPath(),F.arc(16,16,13,0,7),F.fill()}),depthWrite:!1,color:"#bff5e4",size:.07,transparent:!0,opacity:.7}));n.add(y);let R=null,G=0,O=0,H=0,$=0,z=0,Q=0,W=0,st=0,ct=0;t||(R=new ma(e),R.addPass(new ga(n,s)),R.addPass(new ls(new et(512,512),.38,.5,.86)),R.addPass(new _a));function ft(){if(z=i.clientWidth,Q=i.clientHeight,!z)return;let F=Math.min(devicePixelRatio||1,t?1.75:1.5);e.setPixelRatio(F),e.setSize(z,Q,!1),R&&(R.setPixelRatio(F),R.setSize(z,Q)),s.aspect=z/Q;let q=z/Q<1;s.fov=q?50:46,ct=q?6.2:0,q?s.setViewOffset(z,Q,0,-Q*.222,z,Q):s.setViewOffset(z,Q,-z*.19,0,z,Q),s.updateProjectionMatrix()}ft(),addEventListener("resize",ft),addEventListener("pointermove",F=>{G=F.clientX/innerWidth-.5,O=F.clientY/innerHeight-.5});let Dt=new Yn([ue(0,7.2,17),ue(0,5.2,0),ue(-.6,4.2,-24),ue(.5,4.4,-46),ue(0,5,-59.2)]),Tt=new Yn([ue(0,4.4,-20),ue(0,4,-30),ue(0,4,-50),ue(0,4.4,-72),ue(0,4.7,-72)]);return{banki:h,oferty:P,biuro:_,szyld:d,postep(F,q){W=F,q&&(st=F)},rozmiar:ft,rys(F){st+=(W-st)*.09,H+=(G-H)*.05,$+=(O-$)*.05;let q=Dt.getPoint(us(st)),ot=Tt.getPoint(us(st));q.z+=ct*st,s.position.set(q.x+H*1.6+Math.sin(F*.4)*.12,q.y-$*.9+Math.sin(F*.55)*.08,q.z),s.lookAt(ot);let j=us(.08+st*1.02+Math.sin(F*.7)*.012);f.geometry.setDrawRange(0,Math.floor(j*500)*36),p.position.copy(u.getPoint(j)).y=.4,p.visible=f.visible=st<.97;let yt=hu(st,.72,1);P.forEach((bt,It)=>{let Lt=It<2?-1:1,J=It%2,nt=hu(yt,It*.12,.6+It*.12);bt.position.set(Lt*((t?2.1:3.3)+J*(t?.35:1.5)),(J?6.6:4.3)+Math.sin(F*.9+It*1.7)*.13+(1-nt)*5,t?-1.4:.6-J*1.4),bt.rotation.y=-Lt*.42+(1-nt)*3*Lt,bt.scale.setScalar((t?.72:1)*(.2+.8*nt)),bt.material.opacity=nt}),C.userData.ruch(F),N.material.opacity=.45+Math.sin(F*1.3)*.08,y.rotation.z=Math.sin(F*.05)*.04,R?R.render():e.render(n,s)}}}function Vg(i,t){let[e,n]=fu(i,!1);e.shadowMap.enabled=!0,e.shadowMap.type=Pl,n.environmentIntensity=.45;let s=new _e(30,1,.1,80),r=new ie;n.add(r);let a=new Zn("#ffffff",2.6);a.position.set(-5,11,6),a.castShadow=!0,a.shadow.mapSize.set(1536,1536),Object.assign(a.shadow.camera,{left:-9,right:9,top:8,bottom:-8}),a.shadow.radius=6,n.add(a,new Vs("#bff5e4","#0b2e23",.8)),r.add(Xt(14.4,.5,9,he("#0f4a3c",{roughness:.4}),0,-.25,0,.24),Xt(14,.06,8.6,he("#17604f",{roughness:.55}),0,.01,0,.03));let o=new Hs(1,14,"#3aa48a","#2b8270");o.scale.set(13.6,1,8.2),o.position.y=.05,o.material.transparent=!0,o.material.opacity=.4,r.add(o);let l=Xs(.85);l.position.set(-5.9,.85,2.7),l.rotation.y=.5,r.add(l);let[c,h]=va.klucz(),u=new ie;c.scale.setScalar(.8),u.add(c),u.position.set(5.9,1.5,2.7),r.add(u);let f=[...Array(6)].map((Tt,F)=>{let[q]=va.bank();q.children[q.children.length-1].visible=!1;let ot=new ie;return q.position.y=.95,ot.add(q),ot.scale.setScalar(.001),ot.userData={p:ue((F-2.5)*2,0,-2),s:0},r.add(ot),ot}),p=new ie;p.add(new Ot(new di(1.35,1.42,.16,60),he("#FCED2F",{roughness:.35})),Xt(1.7,.12,.8,he("#ffffff"),0,.95,0,.05),Xt(1.5,.8,.12,he("#135D54"),0,.5,.28,.04)),p.children[0].position.y=.1;let g=du();g.scale.setScalar(.62),g.position.set(.42,1,.05),p.add(g);let _=new Ot(new tn(1.35,.42),new pe({map:uu(),transparent:!0}));_.position.set(0,.53,.35),p.add(_),p.position.set(0,0,1.2),p.scale.setScalar(.001),r.add(p),r.traverse(Tt=>{Tt.isMesh&&(Tt.castShadow=!0,Tt.receiveShadow=!0)});let m=new pe({color:"#FCED2F"}),d=new pe({color:"#9fe8d4",transparent:!0,opacity:.38}),T=new pe({color:"#9fe8d4"}),S=4,v="sam",N,C,I,P=[],b=0,y=0,R=0,G=0,O=0,H=0,$=new Ot(new Cn(.19,24,24),new pe({color:"#fffbd0"}));$.add(new fn("#FCED2F",9,5)),r.add($);let z=[...Array(6)].map(()=>{let Tt=Xt(.3,.4,.04,he("#ffffff",{emissive:"#9fe8d4",emissiveIntensity:.5}),0,0,0,.02);return Tt.visible=!1,r.add(Tt),Tt});function Q(Tt,F){S=Tt,v=F;let q=[ue(-4.9,.12,3.2)];f.forEach((ot,j)=>{let yt=j<S,bt=ot.userData;bt.s=yt?S>4?.8:.95:0,yt&&(F==="sam"?(bt.p.set(-4.1+j*8.2/(S-1),0,j%2?.7:-2.7),q.push(ue(bt.p.x,.12,bt.p.z+1.15))):bt.p.set((j-(S-1)/2)*2.15,0,-2.7+Math.abs(j-(S-1)/2)*.25))}),F==="rm"&&q.push(ue(-2,.12,3.1),ue(0,.12,2.9),ue(2,.12,3.1)),q.push(ue(4.9,.12,3.2)),N=new Yn(q,!1,"catmullrom",.5),[C,I,...P].forEach(ot=>{ot&&(r.remove(ot),ot.geometry.dispose())}),I=new Ot(new gi(N,300,.035,6),d),C=new Ot(new gi(N,300,.07,8),m),r.add(I,C),b=0,P=[],F==="rm"&&f.slice(0,S).forEach(ot=>{let j=ot.userData.p,yt=new es(ue(j.x,.9,j.z+.7),ue(j.x*.6,2.7,-.5),ue(0,1.15,1)),bt=new Ot(new gi(yt,50,.028,6),T);bt.userData.q=yt,r.add(bt),P.push(bt)})}let W=0,st=0;function ct(){W=i.clientWidth,st=i.clientHeight,W&&(e.setPixelRatio(Math.min(devicePixelRatio||1,1.75)),e.setSize(W,st,!1),s.aspect=W/st,s.updateProjectionMatrix())}ct(),addEventListener("resize",ct),Q(4,"sam"),i.parentNode.addEventListener("pointermove",Tt=>{let F=i.getBoundingClientRect();y=(Tt.clientX-F.left)/F.width-.5,R=(Tt.clientY-F.top)/F.height-.5}),i.parentNode.addEventListener("pointerleave",()=>{y=R=0});let ft=ue(0,0,0),Dt=(Tt,F,q)=>{ft.set(0,q,0),F.localToWorld(ft),ft.project(s),t[Tt].style.transform=`translate(${(ft.x*.5+.5)*W}px,${(-ft.y*.5+.5)*st}px) translate(-50%,-50%)`};return{ustaw:Q,rozmiar:ct,rys(Tt,F){let q=Math.min(.05,Tt-H||0);H=Tt,G+=(y-G)*.06,O+=(R-O)*.06,r.rotation.y=G*.35+Math.sin(Tt*.3)*.05;let ot=us(1.5/s.aspect,.9,1.6)*1.06;s.position.set(0,14.5*ot-O*3,15.5*ot),s.lookAt(0,.35,.1);let j=F?1:.09;f.forEach(Lt=>{Lt.position.lerp(Lt.userData.p,j),Lt.scale.setScalar(Math.max(.001,Lt.scale.x+(Lt.userData.s-Lt.scale.x)*j))});let yt=v==="rm";p.scale.setScalar(Math.max(.001,p.scale.x+((yt?1.12:0)-p.scale.x)*j));let bt=N.getLength();b+=q*4.3,b>bt+5&&(b=0);let It=F?1:us(b/bt);C.geometry.setDrawRange(0,Math.floor(It*300)*48),$.position.copy(N.getPointAt(It)).y=.3,z.forEach((Lt,J)=>{if(Lt.visible=yt&&J<S,Lt.visible){let nt=(Tt*.45+J*.23)%1;Lt.position.copy(P[J].userData.q.getPoint(nt)),Lt.rotation.y=Tt*2+J}}),h(Tt),u.rotation.y=Tt*.8,u.position.y=1.5+Math.sin(Tt*2)*.12,g.userData.ruch(Tt),e.render(n,s),Dt("dom",l,1.75),Dt("klucze",u,1.45),t.biuro&&(Dt("biuro",p,2.05),t.biuro.style.opacity=yt?1:0)}}}window.RM3D={hero:kg,mapa:Vg,ikony:su}});Hg();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
