import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideEchartsCore } from 'ngx-echarts';
import * as echarts from 'echarts/core';


import { routes } from './app.routes';

import {
  BarChart,
  LineChart,
  PieChart,
} from 'echarts/charts';

import {
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from 'echarts/components';

import {
  LabelLayout,
  UniversalTransition,
} from 'echarts/features';

import { CanvasRenderer } from 'echarts/renderers';


echarts.use([
  BarChart,
  LineChart,
  PieChart,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  LabelLayout,
  UniversalTransition,
  CanvasRenderer,
]);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
     provideHttpClient(),
     provideEchartsCore({
      echarts,
    }),
  ]
};
