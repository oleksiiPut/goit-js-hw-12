import{a as f,S as P,i as s}from"./assets/vendor-S2qh7U4E.js";(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function o(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(e){if(e.ep)return;e.ep=!0;const r=o(e);fetch(e.href,r)}})();const R="28245233-b42719d95300d696a532045bb",B="https://pixabay.com/api/",$=15;f.defaults.baseURL=B;async function m(t,i){const o={key:R,q:t,image_type:"photo",orientation:"horizontal",safesearch:!0,page:i,per_page:$};return(await f.get("",{params:o})).data}const h=document.querySelector(".gallery"),p=document.querySelector(".loader"),g=document.querySelector(".load-more-btn"),M=new P(".gallery a",{captionsData:"alt",captionDelay:250});function y(t){const i=t.map(({webformatURL:o,largeImageURL:n,tags:e,likes:r,views:a,comments:q,downloads:v})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${n}">
          <img
            class="gallery-image"
            src="${o}"
            alt="${e}"
            loading="lazy"
          />
        </a>
        <ul class="info">
          <li class="info-item">
            <p class="info-item-label">Likes</p>
            <p class="info-item-value">${r}</p>
          </li>
          <li class="info-item">
            <p class="info-item-label">Views</p>
            <p class="info-item-value">${a}</p>
          </li>
          <li class="info-item">
            <p class="info-item-label">Comments</p>
            <p class="info-item-value">${q}</p>
          </li>
          <li class="info-item">
            <p class="info-item-label">Downloads</p>
            <p class="info-item-value">${v}</p>
          </li>
        </ul>
      </li>
    `).join("");h.insertAdjacentHTML("beforeend",i),M.refresh()}function O(){h.innerHTML=""}function b(){p.hidden=!1}function E(){p.hidden=!0}function L(){g.hidden=!1}function w(){g.hidden=!0}const S=document.querySelector(".form"),x=document.querySelector(".load-more-btn"),A=document.querySelector(".gallery");let d="",u=1,c=0,l=0;S.addEventListener("submit",H);x.addEventListener("click",_);async function H(t){t.preventDefault();const i=t.target.elements["search-text"].value.trim();if(!i){s.warning({title:"Warning",message:"Please enter a search query.",position:"topRight"});return}d=i,u=1,c=0,l=0,O(),w(),b();try{const o=await m(d,u);if(!o.hits||o.hits.length===0){s.info({title:"Nothing found",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}c=o.totalHits,l+=o.hits.length,y(o.hits),l<c?L():s.info({title:"End of results",message:"We're sorry, but you've reached the end of search results.",position:"topRight"})}catch(o){s.error({title:"Error",message:"Something went wrong. Please try again later.",position:"topRight"}),console.error(o)}finally{E(),S.reset()}}async function _(){u+=1,w(),b();try{const t=await m(d,u);l+=t.hits.length,y(t.hits),D(),l<c?L():s.info({title:"End of results",message:"We're sorry, but you've reached the end of search results.",position:"topRight"})}catch(t){s.error({title:"Error",message:"Something went wrong. Please try again later.",position:"topRight"}),console.error(t)}finally{E()}}function D(){const t=A.querySelector(".gallery-item");if(!t)return;const{height:i}=t.getBoundingClientRect();window.scrollBy({top:i*2,behavior:"smooth"})}
//# sourceMappingURL=index.js.map
