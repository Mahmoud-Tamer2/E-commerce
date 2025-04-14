import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, Renderer2, RendererFactory2 } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
@Injectable({
  providedIn: 'root'
})
export class MytranslatService {
  private readonly _TranslateService=inject(TranslateService)
  private readonly _platID=inject(PLATFORM_ID)
  private readonly _Renderer2=inject(RendererFactory2).createRenderer(null,null)

  constructor() { 

    if(isPlatformBrowser(this._platID)){
      let savedLang=   localStorage.getItem('lang');

      this._TranslateService.setDefaultLang('en');

      if(savedLang!==null){
        this._TranslateService.use(savedLang !)
      }

      this.changeDirection()
    }
  
  }

  changeDirection():void{
    let savedLang=   localStorage.getItem('lang');
    if(savedLang === 'en'){
 this._Renderer2.setAttribute(document.documentElement,'dir','ltr')
 this._Renderer2.setAttribute(document.documentElement,'lang','rtl')
    }else if(savedLang === 'ar'){
      this._Renderer2.setAttribute(document.documentElement,'dir','rtl')
      this._Renderer2.setAttribute(document.documentElement,'lang','arr')
    }
  }

  changeLang(lang:string):void{

    if(isPlatformBrowser(this._platID)){
      localStorage.setItem('lang',lang);
      this._TranslateService.use(lang);
      this.changeDirection()
    }
  }
}
