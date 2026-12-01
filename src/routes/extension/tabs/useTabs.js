import { useState, useEffect, useCallback } from 'react'
import browser from '~target/extension/browser'
import { Error } from '~co/overlay/dialog'

const required = { permissions: ['tabs'] }

let cache = []
async function preload() {
    if (!await browser.permissions.contains(required))
        return []

    let tabs = await browser.tabs.query(
        (await browser.windows.getCurrent())?.type == 'popup' ?
            //in case runing in separate popup window
            { windowType: 'normal' } :
            //normal behaviour
            { currentWindow: true }
    )

    return cache = tabs.filter(({url, pinned})=>
        /^https?/i.test(url) && !pinned
    )
}

export { preload }

export default function useTabs() {
    const [tabs, setTabs] = useState(cache)
    const [granted, setGranted] = useState(true)

    const load = useCallback(async()=>{
        setGranted(await browser.permissions.contains(required))
        setTabs(await preload())
    }, [])

    useEffect(()=>{
        load()
    }, [])

    //browsers reject a permission request made outside of a user gesture
    const requestPermission = useCallback(async()=>{
        try {
            await browser.permissions.request(required)
        } catch(e) {
            return Error(e)
        }

        await load()
    }, [])

    return { tabs, setTabs, granted, requestPermission }
}