import type {ReactNode} from "react";

export default function Template({children}:{children:ReactNode}){
  return <><div className="route-curtain" aria-hidden="true">{Array.from({length:6},(_,i)=><i key={i} style={{animationDelay:i*25+"ms"}}/>)}</div>{children}</>;
}
