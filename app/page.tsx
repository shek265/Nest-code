'use client';
// import HeavyComponent from "./components/HeavyComponent";

// import _ from 'lodash';

// const HeavyComponent = dynamic(()=> import('./components/HeavyComponent'),{
//   loading: ()=> <p>loading...</p>,
//   ssr: false,
// })


export default function Home() {
  // const session = await auth();
  // if(!session)
  //   redirect('/signin');
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start relative ">
      
     
        {/* Hello {session?.user?.name} <AddToCart/> */}
        <h1>I am the lord Jezuz chrust</h1>
        <button onClick={async()=> {
          const _ = (await import('lodash')).default;
          const a = [
            {"name":'e'},
            {"name":'a'},
            {"name":'z'},
          ]
          const order = _.orderBy(a,['name']) ;
          console.log(order)       }}>SHow</button>
        {/* {isVisible && <HeavyComponent />} */}
        {/* <Image src='https://reactnative.dev/img/tiny_logo.png' alt="Sky image" className="object-cover" sizes="100vw" priority quality={100} fill /> */}
      </main>
    </div>
  );
}


// export const metadata: Metadata = {
// title: "fuck you",
// description: "double fuck you"
// }

// export async function generateMetadata():Promise<Metadata>{
// // const product = await fetch('');
// return{
//   title: "fuck you",
//   description:"double fuck you"
// }
// }