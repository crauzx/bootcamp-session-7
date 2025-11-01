// https://jellybellywikiapi.onrender.com/api/Beans/1

import JellyDetail from "./jelly-detail"

export default async function JellyDetailPage ({ params }) {
    const { slug } = await params

    return (
        <div>
            Jelly Detail { slug }
            <JellyDetail slug={slug} />
        </div>
    )
}