import {Component} from '@angular/core'; import {CommonModule} from '@angular/common';
type ModuleCard={title:string;description:string;icon:string;count:string};
@Component({selector:'app-root',standalone:true,imports:[CommonModule],templateUrl:'./app.component.html'})
export class AppComponent {
 activePage='لوحة التحكم';
 readonly modules:ModuleCard[]=[
 {title:'تصاريح العمل',description:'إنشاء ومراجعة واعتماد وإغلاق التصاريح',icon:'📋',count:'إدارة التصاريح'},
 {title:'الحوادث والوقائع',description:'الحوادث والإصابات والوقائع الوشيكة والتحقيقات',icon:'🚨',count:'تسجيل ومتابعة'},
 {title:'التفتيش والتدقيق',description:'الجولات التفتيشية والملاحظات والإجراءات',icon:'🔎',count:'خطط التفتيش'},
 {title:'تقييم المخاطر',description:'تحديد المخاطر وتقييمها وإجراءات التحكم',icon:'⚠️',count:'سجل المخاطر'},
 {title:'التدريب والتوعية',description:'التدريبات والتوجيهات وسجلات الحضور',icon:'🎓',count:'سجلات التدريب'},
 {title:'المؤشرات والتقارير',description:'مؤشرات الأداء والتقارير الدورية',icon:'📊',count:'لوحة المؤشرات'}];
 setPage(page:string){this.activePage=page;}
}