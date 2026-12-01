/* FarmaDM2 v6.74 · Guía documental transversal de técnica de inyección de insulina.
   Contenido educativo para personal de farmacia; no modifica tratamientos ni sustituye capacitación individual. */
(function () {
  'use strict';
  let current = 'lapiz';
  const tabs = [
    {id:'lapiz',label:'Lápiz de insulina'},
    {id:'jeringa',label:'Vial y jeringa'},
    {id:'sitios',label:'Sitios y rotación'},
    {id:'dudas',label:'Dudas frecuentes'}
  ];
  const steps = list => `<ol class="ti-steps">${list.map(s=>`<li><strong>${s.title}</strong><p>${s.text}</p></li>`).join('')}</ol>`;
  const skinSVG = `<figure class="ti-figure"><svg viewBox="0 0 450 184" role="img" aria-labelledby="ti-skin-title ti-skin-desc" xmlns="http://www.w3.org/2000/svg"><title id="ti-skin-title">Esquema de administración subcutánea</title><desc id="ti-skin-desc">Capas de piel, tejido subcutáneo y músculo, con una aguja representada perpendicularmente de forma esquemática para ilustrar la administración subcutánea general.</desc><rect x="14" y="29" width="422" height="36" rx="10" fill="#f9d7c6"/><rect x="14" y="66" width="422" height="54" rx="8" fill="#f4e6b6"/><rect x="14" y="121" width="422" height="42" rx="8" fill="#d8bfd7"/><g font-family="system-ui,sans-serif" font-size="14" fill="#274c4d"><text x="278" y="52">Piel</text><text x="278" y="96">Tejido subcutáneo</text><text x="278" y="148">Músculo</text></g><path d="M172 10 L172 79" stroke="#176c74" stroke-width="11" stroke-linecap="round"/><path d="M172 12 L172 78" stroke="#edf5f5" stroke-width="4" stroke-linecap="round"/><circle cx="172" cy="80" r="6" fill="#126d70"/><path d="M172 0 L172 18" stroke="#176c74" stroke-width="19" stroke-linecap="round"/></svg><figcaption>Esquema conceptual, no a escala. En términos generales se representa la administración subcutánea en 90°, aunque la técnica concreta depende del dispositivo, la aguja y las indicaciones profesionales.</figcaption></figure>`;
  const bodySVG = `<figure class="ti-figure ti-sites-figure"><svg viewBox="92 4 155 248" role="img" aria-labelledby="ti-sites-title ti-sites-desc" xmlns="http://www.w3.org/2000/svg"><title id="ti-sites-title">Zonas generales de administración subcutánea</title><desc id="ti-sites-desc">Figura frontal esquemática, con zonas resaltadas en abdomen, caras externas de los muslos y zonas posterolaterales de brazos. No es un mapa de puntos exactos.</desc>
   <g stroke="#568f87" stroke-width="3" fill="#e7f3ee"><circle cx="170" cy="42" r="22"/><rect x="141" y="64" width="58" height="98" rx="24"/><path d="M142 77 L116 144 M198 77 L224 144" stroke-width="20" stroke-linecap="round"/><path d="M154 156 L143 244 M185 156 L196 244" stroke-width="23" stroke-linecap="round"/></g>
   <g fill="#60b9a0" fill-opacity=".62" stroke="#138073" stroke-width="2"><ellipse cx="170" cy="119" rx="20" ry="23"/><ellipse cx="145" cy="184" rx="13" ry="23"/><ellipse cx="192" cy="184" rx="13" ry="23"/><ellipse cx="120" cy="112" rx="9" ry="16"/><ellipse cx="218" cy="112" rx="9" ry="16"/></g>
   <g font-family="system-ui,sans-serif" fill="#244d4a" font-size="15"><text x="274" y="84" font-weight="700">Zonas habituales</text><text x="274" y="113">• Abdomen</text><text x="274" y="145">• Muslos</text><text x="274" y="177">• Brazos (cara posterior)</text><text x="274" y="209">• Región glútea</text><text x="20" y="268" font-size="12" fill="#547773">Dibujo esquemático, no reemplaza capacitación práctica</text></g>
   <path d="M205 114 L258 114" stroke="#26857c" stroke-width="2" stroke-dasharray="5 4"/></svg><div class="ti-site-legend"><span>Abdomen</span><span>Muslos</span><span>Brazos (cara posterior)</span><span>Región glútea</span></div><figcaption>Las zonas deben seleccionarse según el plan educativo recibido. Evitar lesiones, cicatrices, endurecimientos y áreas con lipohipertrofia.</figcaption></figure>`;
  const sections = {
    lapiz: () => `<div class="ti-intro-grid"><div><h3>Antes de comenzar</h3><p>Esta guía explica la secuencia <strong>general</strong> del uso de un lápiz de insulina. Las instrucciones exactas de preparación, comprobación de flujo, contador y permanencia de la aguja <strong>dependen de la marca y presentación</strong>.</p><div class="ti-note"><b>En el mesón:</b> si la persona pregunta por primera vez cómo utilizar el dispositivo o manifiesta dificultades, conviene verificar que haya recibido una demostración práctica por el equipo de salud.</div></div>${skinSVG}</div>
      ${steps([
        {title:'Identificar el producto',text:'Comprobar el nombre de la insulina, concentración, tipo de lápiz, fecha de vencimiento y pauta prescrita. No asumir equivalencia entre concentraciones o dispositivos.'},
        {title:'Preparación e higiene',text:'Lavar y secar las manos; examinar el aspecto de la insulina. Si es una suspensión turbia, homogeneizar según el folleto específico; las soluciones transparentes no se resuspenden.'},
        {title:'Colocar una aguja nueva y verificar el flujo',text:'Instalar una aguja compatible nueva y realizar la comprobación de flujo si así lo indica el fabricante. La cantidad utilizada para esa comprobación no sustituye la dosis prescrita.'},
        {title:'Seleccionar la dosis prescrita',text:'Usar el selector y confirmar la indicación del contador conforme al lápiz. No calcular conversiones ni transferir insulina desde un lápiz a una jeringa por iniciativa propia.'},
        {title:'Administrar en tejido subcutáneo sano',text:'Elegir una zona indicada, rotando el punto de aplicación. La posición de la aguja y la necesidad de pliegue cutáneo dependen de su longitud, la técnica enseñada y las características de la persona.'},
        {title:'Completar la administración y desechar la aguja',text:'Mantener el dispositivo en la piel durante el tiempo indicado por el fabricante, retirar la aguja y eliminarla en un recipiente seguro para cortopunzantes. No reutilizar ni compartir agujas o lápices.'}
      ])}
      <div class="ti-refbox"><b>Distinción importante:</b> un lápiz precargado, uno recargable y una pluma multidosis no tienen necesariamente el mismo procedimiento. Consultar siempre el folleto correspondiente.</div>`,
    jeringa: () => `<div class="ti-intro-grid"><div><h3>Vial y jeringa de insulina</h3><p>Orientación general para preparaciones autorizadas para extracción desde <strong>vial</strong> con una jeringa compatible. No utilizar este procedimiento para extraer insulina desde lápices o cartuchos.</p><div class="ti-note"><b>Precaución:</b> verificar que la concentración del vial coincida con la graduación de la jeringa; las instrucciones no permiten adaptar por cuenta propia productos de concentración diferente.</div></div>${skinSVG}</div>
      ${steps([
        {title:'Verificar vial, concentración y jeringa',text:'Identificar producto, concentración, fecha de vencimiento y estado de conservación. Confirmar que la jeringa sea apropiada para esa concentración y que la dosis haya sido prescrita.'},
        {title:'Higiene y preparación del vial',text:'Lavar y secar las manos. Seguir la indicación del producto para limpiar el tapón y preparar el vial. Si la insulina es turbia, resuspender con movimientos suaves según el folleto específico, sin agitar bruscamente.'},
        {title:'Preparar la extracción',text:'Para los viales convencionales, introducir aire equivalente a la cantidad que se extraerá cuando el fabricante así lo indique; luego extraer la cantidad prescrita usando una jeringa compatible. Comprobar la graduación y corregir burbujas según la técnica enseñada.'},
        {title:'Seleccionar una zona apropiada',text:'Elegir tejido subcutáneo sano y rotar el punto de aplicación. El pliegue cutáneo y el ángulo no son universales: dependen de la longitud de la aguja, el tejido de la persona y la capacitación recibida.'},
        {title:'Administrar y desechar',text:'Inyectar mediante la técnica demostrada por el equipo de salud; retirar y desechar la jeringa y aguja en un contenedor apropiado para cortopunzantes. No reutilizar.'}
      ])}
      <div class="ti-refbox"><b>Mezclar no es resuspender.</b> Combinar insulinas distintas en una misma jeringa solo corresponde cuando existe indicación expresa y compatibilidad demostrada para los productos concretos. La sección «Preparación y mezcla segura» del catálogo de Insulinas amplía esta distinción.</div>`,
    sitios: () => `<div class="ti-intro-grid"><div><h3>Subcutánea, no intramuscular</h3><p>La insulina se administra en el tejido subcutáneo. La técnica debe ser adecuada a la aguja y al dispositivo para evitar una inyección involuntaria en el músculo.</p><p><strong>Rotar</strong> significa cambiar sistemáticamente el punto de aplicación dentro de las zonas indicadas, sin repetir siempre el mismo lugar.</p></div>${bodySVG}</div>
      <div class="ti-two-col"><section class="ti-panel"><h4>Antes de utilizar un sitio</h4><ul><li>Comprobar que la piel esté sana, limpia y sin signos de infección.</li><li>Evitar áreas endurecidas, con bultos, cicatrices o lipohipertrofia.</li><li>Respetar la técnica de rotación enseñada y las recomendaciones de la presentación.</li></ul></section><section class="ti-panel"><h4>Por qué es importante rotar</h4><ul><li>La aplicación repetida en el mismo punto favorece alteraciones del tejido subcutáneo.</li><li>La lipohipertrofia puede modificar la absorción de la insulina.</li><li>Si se detectan bultos o cambios de la piel, orientar a revisar la técnica con el equipo de salud.</li></ul></section></div>
      <div class="ti-refbox"><b>Agujas:</b> FITTER Forward 2025 describe agujas cortas para lápiz como opción habitual, pero el uso de pliegue cutáneo y ángulo de aplicación requiere considerar la aguja y la persona. La guía no reemplaza una evaluación individual de la técnica.</div>`,
    dudas: () => `<h3>Preguntas que pueden surgir en farmacia</h3><div class="ti-faq">
      <details><summary>¿Todas las insulinas deben agitarse antes de administrarlas?</summary><p>No. Las suspensiones turbias (por ejemplo, NPH y determinadas premezclas) pueden requerir homogeneización suave según su presentación. Las insulinas transparentes en solución no se resuspenden. Verificar el folleto del producto.</p></details>
      <details><summary>¿Se puede utilizar la misma aguja más de una vez?</summary><p>La recomendación es utilizar una aguja o jeringa nueva por aplicación. No deben compartirse agujas, jeringas ni lápices entre personas.</p></details>
      <details><summary>¿Qué significa que aparezcan bultos en la zona de inyección?</summary><p>Podrían corresponder a lipohipertrofia u otras alteraciones. No puede determinarse su causa desde el mesón. Recomendar revisión de los sitios y de la técnica con el equipo de salud; evitar aplicar en áreas alteradas.</p></details>
      <details><summary>¿El procedimiento es idéntico para todos los lápices?</summary><p>No. Pueden cambiar el sistema de preparación, la comprobación de flujo, la forma de visualizar la dosis y el tiempo durante el que debe mantenerse la aguja. Consultar instrucciones del dispositivo específico.</p></details>
      <details><summary>¿La guía permite explicar o modificar la cantidad de insulina que debe inyectarse?</summary><p>No. Las decisiones sobre dosis y cambios del tratamiento corresponden al equipo tratante. Este recurso se limita a aspectos generales de técnica y seguridad.</p></details>
      <details><summary>¿Cómo actuar si una persona nunca ha recibido una demostración práctica?</summary><p>Facilitar el acceso a una capacitación individualizada por el equipo de salud que prescribe o enseña la técnica. La lectura de esta guía no reemplaza la demostración y verificación práctica del procedimiento.</p></details>
      </div>`
  };
  function render(fromFicha=false) {
    return `<section class="ti" aria-label="Guía educativa sobre técnica de inyección de insulina">
      <button type="button" class="back ti-back" data-ti-back>${fromFicha?'← Volver a la ficha':'← Volver a insulinas'}</button>
      <div class="ti-header"><span class="ti-eyebrow">RECURSO EDUCATIVO · INSULINAS</span><h2>Técnica de administración subcutánea</h2><p>Procedimientos generales de referencia para personal de farmacia. Escoge un tema según la duda que necesites resolver; no es necesario recorrer toda la guía.</p></div>
      <p class="ti-scope"><strong>Alcance:</strong> información general para consulta y educación asincrónica. No sustituye el folleto del dispositivo, la demostración práctica, la prescripción ni las indicaciones del equipo tratante. Nunca calcular ni modificar dosis mediante esta guía.</p>
      <div class="ti-tabs" role="tablist" aria-label="Temas de técnica de administración">
      ${tabs.map(t=>`<button type="button" role="tab" id="ti-tab-${t.id}" data-ti-tab="${t.id}" aria-controls="ti-panel" aria-selected="${t.id===current}" tabindex="${t.id===current?0:-1}">${t.label}</button>`).join('')}
      </div><div class="ti-content" id="ti-panel" role="tabpanel" aria-labelledby="ti-tab-${current}" tabindex="0">${sections[current]()}</div>
      <section class="ti-sources" aria-label="Referencias y límites"><h3>Fuentes y alcance documental</h3><ul>
        <li><a href="https://redcronicas.minsal.cl/protocolo-de-insulinizacion/" rel="noopener noreferrer" target="_blank">MINSAL Chile. Protocolo de insulinización para personas con DM2 (2021)</a> · formas de administración, agujas, educación</li>
        <li><a href="https://doi.org/10.1016/j.mayocp.2025.01.004" rel="noopener noreferrer" target="_blank">Klonoff y cols. FITTER Forward (2025)</a> · técnica, rotación y dispositivos</li>
        <li><a href="https://doi.org/10.2337/dc26-S009" rel="noopener noreferrer" target="_blank">ADA. Standards of Care 2026, sección 9</a> · técnica y sitios de inyección</li>
        <li>Instituto Sanitas. <em>Insulina: guía práctica de inyección con jeringa</em>, código INS 09-2023-005 (documento aportado al proyecto; fecha de publicación no verificada); utilizado como material complementario, no reproducido</li>
      </ul><p class="muted mini">Síntesis elaborada: 01-12-2026. Las instrucciones regulatorias de cada presentación y su actualización deben comprobarse por separado. Revisión clínica profesional integral pendiente.</p></section>
      </section>`;
  }
  function bind(goBack) {
    const back=document.querySelector('[data-ti-back]');
    if(back) back.addEventListener('click',goBack);
    const panel=document.getElementById('ti-panel');
    const choose = (id,focus=false) => {
      if(!sections[id]||!panel)return;
      current=id;
      for(const btn of document.querySelectorAll('[data-ti-tab]')){
        const selected=btn.dataset.tiTab===id;
        btn.setAttribute('aria-selected',String(selected));
        btn.tabIndex=selected?0:-1;
      }
      panel.innerHTML=sections[id]();
      panel.setAttribute('aria-labelledby','ti-tab-'+id);
      if(focus)document.getElementById('ti-tab-'+id)?.focus({preventScroll:true});
    };
    for(const btn of document.querySelectorAll('[data-ti-tab]')){
      btn.addEventListener('click',()=>choose(btn.dataset.tiTab));
      btn.addEventListener('keydown',event=>{
        const ix=tabs.findIndex(t=>t.id===btn.dataset.tiTab);
        let next=null;
        if(event.key==='ArrowRight')next=tabs[(ix+1)%tabs.length].id;
        else if(event.key==='ArrowLeft')next=tabs[(ix+tabs.length-1)%tabs.length].id;
        else if(event.key==='Home')next=tabs[0].id;
        else if(event.key==='End')next=tabs[tabs.length-1].id;
        if(next){event.preventDefault();choose(next,true);}
      });
    }
  }
  function reset(){current='lapiz';}
  window.FarmaDM2InjectionGuide={render,bind,reset};
})();
