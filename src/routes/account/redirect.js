import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { userStatus } from '~data/selectors/user'
import { refresh } from '~data/actions/user'
import sessionStorage from '~modules/sessionStorage'

import { Outlet, Navigate, useSearchParams } from 'react-router-dom'

function isInternal(url) {
    return url.protocol == location.protocol && url.host == location.host
}

function isRaindrop(url) {
    return /^https?:$/.test(url.protocol) && /(^|\.)raindrop\.io$/.test(url.hostname)
}

function parseRedirect(raw) {
    if (!raw) return

    let url
    try { url = new URL(raw, location.href) } catch(e) { return }

    if (isInternal(url) || isRaindrop(url))
        return url
}

export default function AccountRedirect() {
    const dispatch = useDispatch()

    const [search] = useSearchParams()
    const authorized = useSelector(state=>userStatus(state).authorized)

    useEffect(()=>{
        dispatch(refresh())
    }, [])

    const requested = parseRedirect(search.get('redirect'))
    if (requested)
        sessionStorage.setItem('redirect', requested.href)

    if (authorized == 'yes'){
        const redirect = parseRedirect(sessionStorage.getItem('redirect'))
        sessionStorage.removeItem('redirect')

        if (!redirect)
            return <Navigate to='/' replace />

        if (isInternal(redirect))
            return <Navigate to={redirect.pathname + redirect.search + redirect.hash} replace />

        location.href = redirect.href
        return null
    }

    return (
        <Outlet />
    )
}