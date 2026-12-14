import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { errorInterceptor } from './interceptors/error-interceptor';
import { authInterceptor } from './interceptors/auth-interceptor';

import { routes } from './app.routes';
import { es_ES, provideNzI18n } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import es from '@angular/common/locales/es';
import { provideNzIcons } from 'ng-zorro-antd/icon';
import { DownOutline, DownSquareOutline, HolderOutline, MoreOutline, ReadOutline, SettingOutline } from '@ant-design/icons-angular/icons';
import { provideIcons } from '@ng-icons/core';
import { lucideCheckLine, lucideChevronDown, lucideEye, lucideEyeOff, lucideFile, lucideFilePen, lucideFolder, lucideHelpCircle, lucideSave, lucideSettings, lucideTrash } from '@ng-icons/lucide';
import { NzModalService } from 'ng-zorro-antd/modal';

registerLocaleData(es);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideNzI18n(es_ES),
    provideNzIcons([ReadOutline, SettingOutline, MoreOutline, DownSquareOutline, HolderOutline, DownOutline,  ]),
    provideIcons({ 
      lucideFile, 
      lucideFolder, 
      lucideSave, 
      lucideSettings, 
      lucideHelpCircle, 
      lucideTrash, 
      lucideChevronDown,
      lucideFilePen,
      lucideEyeOff,
      lucideEye
     }),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
    NzModalService
  ]
  
};
