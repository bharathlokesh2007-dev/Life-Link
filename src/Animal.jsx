function Hello()
{
    return(
        <p style={{textAlign:"left"}}>Hello</p>
    );
}
function Galaxy(props)
{
    return (
        <div style={{
            textAlign:"center"
        }}>
        <h2><b>Name:{props.name}</b></h2>
        <h2>Position:{props.position}</h2>
        </div>
    );
}
function Star()
{
    return (
        <Galaxy name="Lion"
        position=" King of the Jungle"/>
    );
}
function Summary(props)
{
    return (
        <p style={{textAlign:"justify"}}>
            Results-driven and highly motivated professional 
            seeking a {props.job} position in a leading
            {props.company}. Possess strong knowledge and hands-on
            experience in {props.skill1}, {props.skill2}, and {props.skill3}.
            Adept at problem-solving, teamwork, and delivering
            high-quality technical solutions. Passionate about 
            learning new technologies and contributing to 
            organizational growth through innovation and continuous 
            improvement. 
            Eager to leverage technical expertise and analytical skills 
            to achieve business objectives and drive success in a 
            dynamic corporate environment.
        </p>
    );
}
function Animator (){
    return (
        <Summary
        job="Animator"
        company="Garena"
        skill1="Unreal Engine"
        skill2="Blender"
        skill3="Graphic Design"
        ></Summary>
    );
}
function Animal() {
    return (
        <>
            <h1>
                <u>Animals</u>
            </h1>
            <img
                width="500"
                src="https://tse2.mm.bing.net/th/id/OIP.Hv9O-PqrcB_ufVHJ0_-DeQHaEJ?pid=Api&P=0&h=180"
                alt="lion"
            />
            <div style={{ display: "flex" }}>
                <p style={{ textAlign: "justify" }}>
                    In the wild, lions usually live no more than 8 to 10 years because of
                    attacks by humans or other lions, or the effects of goring or kicks
                    from intended prey. In captivity, they may live over 25 years.

                    Where do lions live?

                    Lions live in a variety of habitats but prefer grassland, savanna,
                    dense scrub, and open woodland. Historically, they lived across much
                    of Europe, Asia, and Africa, but now they are mainly found in parts
                    of Africa south of the Sahara.

                    What is a pride of lions?

                    A pride is a group of lions that live together. The members of a
                    pride spend days in several scattered groups that meet to hunt or
                    share a meal. Each pride has its own territory that it defends,
                    ranging from 20 square km (8 square miles) if food is abundant to
                    400 square km
                </p>
            </div>
            <Hello></Hello>
            <Star></Star>
            <Animator></Animator>
        </>
    )
}
export default Animal