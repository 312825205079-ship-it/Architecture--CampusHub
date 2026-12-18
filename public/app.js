import {steps,card,el} from './shared.js';
steps(['Welcome','Components','Responsive layout'],(i,root)=>{
 root.append(el('div','T1 · Architecture','tag'),el('h1',['Welcome to CampusHub','Reusable components','Responsive layout'][i]));
 const c=card(['Student workspace','Shared cards','Cross-platform view'][i]);
 c.append(el('p',['Move through these screens using Previous and Next.','This card is produced by the shared card component.','Resize the browser to see the layout adapt.'][i]));
 if(i===2){const grid=el('div',undefined,'row');for(const title of ['Tasks','Planner','Progress'])grid.append(card(title));c.append(grid)}
 root.append(c);
});
