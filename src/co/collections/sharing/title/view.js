import s from './view.module.styl'
import React from 'react'
import { Header } from '~co/overlay/modal'

export default function CollectionSharingTitleView({ title, _id }) {
    return (
        <Header
            data-no-shadow
            title={<>
                {title} <span className={s.id}>(#{_id})</span>
            </>} />
    )
}
