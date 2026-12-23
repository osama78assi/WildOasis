import{R as D,v as B,a,j as e,x as k,T as E,D as P,E as M,U as $,V as C,f as N,g as s}from"./index-7uFF_O9a.js";import{b as F}from"./apiBookings-DWvE1j1X.js";import{F as H}from"./Flag-BZ6sygkG.js";import{f as d}from"./format-Df8ayWub.js";function V(){const{bookingId:r}=D(),t=["booking",r],{isPending:i,data:o,error:n}=B({queryKey:t,queryFn:()=>F(r),retry:!1});return{booking:o,bookingId:r,isLoading:i,error:n,queryKey:t}}const W=a.div`
  display: flex;
  gap: 1.2rem;
  justify-content: flex-end;
`,Y=a.button`
  color: var(--color-brand-600);
  font-weight: 500;
  text-align: center;
  transition: all 0.3s;
  background: none;
  border: none;
  border-radius: var(--border-radius-sm);
  padding: 0rem 0.5rem;
  margin-right: 2px;

  &:hover,
  &:active {
    color: var(--color-brand-700);
  }
`,I=a.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;
  padding: 0.8rem 0;
`,S=a.span`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-weight: 500;

  & svg {
    width: 2rem;
    height: 2rem;
    color: var(--color-brand-600);
  }
`;function l({icon:r,label:t,children:i}){return e.jsxs(I,{children:[e.jsxs(S,{children:[r,e.jsx("span",{children:t})]}),i]})}const T=a.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.2rem;
  margin-bottom: 1.6rem;
  color: var(--color-grey-500);

  & p:first-of-type {
    font-weight: 500;
    color: var(--color-grey-700);
  }

  @media (max-width: 835px) {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(3, 1fr);
  }
`,z=a.footer`
  padding: 1.6rem 4rem;
  font-size: 1.2rem;
  color: var(--color-grey-500);
  text-align: right;
`,O=a.header`
  border-radius: var(--border-radius-md) var(--border-radius-md) 0 0;
  background-color: var(--color-brand-500);
  padding: 2rem 4rem;
  color: #e0e7ff;
  font-size: 1.8rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  column-gap: 1rem;

  svg {
    height: 3.2rem;
    width: 3.2rem;
  }

  & div:first-child {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    font-weight: 600;
    font-size: 1.8rem;
  }

  & span {
    font-family: "Sono";
    font-size: 2rem;
    margin-left: 4px;
  }

  @media (max-width: 835px) {
    & {
      padding: 1.5rem 2rem;
      flex-direction: column;
      > :first-child {
        margin-bottom: 1rem;
      }
    }
  }
`,G=a.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.6rem 2.2rem;
  border-radius: var(--border-radius-sm);
  margin-top: 2.4rem;

  background-color: ${r=>r.$isPaid?"var(--color-green-100)":"var(--color-yellow-100)"};
  color: ${r=>r.$isPaid?"var(--color-green-700)":"var(--color-yellow-700)"};

  & p:last-child {
    text-transform: uppercase;
    font-size: 1.4rem;
    font-weight: 600;
  }

  svg {
    height: 2.4rem;
    width: 2.4rem;
    color: currentColor !important;
  }

  @media(max-width: 835px) {
    flex-direction: column;
    row-gap: 1rem;
  }
`,q=a.section`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

`,L=a.section`
  padding: 3.2rem 4rem 1.2rem;
  @media (max-width: 835px) {
    padding: 2.2rem 2rem 1.2rem;
  }
`,R=a.p`
  display: inline-block;
`;function A({booking:r}){if(!(r!=null&&r.created_at))return e.jsx(k,{});const{created_at:t,startDate:i,endDate:o,numNights:n,numGuests:c,cabinPrice:u,extrasPrice:h,totalPrice:f,hasBreakfast:m,observations:g,isPaid:p,guests:{fullName:y,email:b,country:j,countryFlag:x,nationalID:v},cabins:{name:w}}=r;return e.jsxs(q,{children:[e.jsxs(O,{children:[e.jsxs("div",{children:[e.jsx(E,{}),e.jsxs("p",{children:[n," nights in Cabin ",e.jsx("span",{children:w})]})]}),e.jsxs("p",{children:[d(new Date(i),"EEE, MMM dd yyyy")," (",P(new Date(i))?"Today":M(i),") — ",d(new Date(o),"EEE, MMM dd yyyy")]})]}),e.jsxs(L,{children:[e.jsxs(T,{children:[e.jsxs("div",{children:[x&&e.jsx(H,{src:x,alt:`Flag of ${j}`,$additionStyle:"display: inline-block; margin-right: 0.5rem"}),e.jsxs(R,{children:[y," ",c>1?`+ ${c-1} guests`:""]})]}),e.jsxs("div",{children:[e.jsx("p",{children:"Email"}),e.jsx("span",{children:b})]}),e.jsxs("div",{children:[e.jsx("p",{children:"National ID"}),e.jsxs("span",{children:["National ID ",v]})]})]}),g&&e.jsx(l,{icon:e.jsx($,{}),label:"Observations",children:g}),e.jsx(l,{icon:e.jsx(C,{}),label:"Breakfast included?",children:m?"Yes":"No"}),e.jsxs(G,{$isPaid:p,children:[e.jsxs(l,{icon:e.jsx(N,{}),label:"Total price",children:[s(f),m&&` (${s(u)} cabin + ${s(h)} breakfast)`]}),e.jsx("p",{children:p?"Paid":"Will pay at property"})]})]}),e.jsx(z,{children:e.jsxs("p",{children:["Booked ",d(new Date(t),"EEE, MMM dd yyyy, p")]})})]})}export{Y as B,A as a,W as b,V as u};
