function Card (props){
    return ( 
        <>
            <div class="card">
                <h2>{props.texto}</h2>
            </div>
            <br/>

            {/*Pacotes npm: https://www.npmjs.com/ */}
            {/*Componentes: https://uiverse.io/  */}
        </>
    )
}

function CardOutro (){
    return ( 
        <>
            Isso é um Card
        </>
    )
}

export default Card;

