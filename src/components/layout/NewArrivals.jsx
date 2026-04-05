import React from 'react'
import Container from '../common/Container'
import Flex from '../common/Flex'
import Product from '../common/Product'
import grande from '/src/assets/grande.png'
import watch from '/src/assets/watch.png'
import basket from '/src/assets/basket.png'
import cat from '/src/assets/cat.png'

const NewArrivals = () => {
  return (
    <Container>
        <Flex className={"justify-between gap-x-6 pt-30"}>
            <Product productImg={grande} badgeName={"New"}/>
            <Product productImg={watch} badgeName={"New"}/>
            <Product productImg={basket} badgeName={"New"}/>
            <Product productImg={cat} badgeName={"New"}/>
        </Flex>
    </Container>
  )
}

export default NewArrivals