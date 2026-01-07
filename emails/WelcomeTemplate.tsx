import React, { CSSProperties } from 'react'
import {Html,Body,Container,Tailwind,Text,Link,Preview} from '@react-email/components'
const WelcomeTemplate = ({name}:{name:string}) => {
  return (
    <Html>
        <Preview>
            Welcome abroad!
        </Preview>
        <Tailwind>
        <Body className='bg-slate-400'>
          <Container>
            <Text className='text-red-300'>Welcome {name}</Text>
            <Link href="https://codewithmosh.com">www.codewithmosh.com</Link>
            </Container>
        </Body>
        </Tailwind>
    </Html>
  )
}
const body:CSSProperties={
background: "blue"
}

export default WelcomeTemplate