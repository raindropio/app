import React from 'react'
import t from '~t'

import Alert from '~co/common/alert'
import { Label, Buttons } from '~co/common/form'
import Button from '~co/common/button'

export default function ExtensionTabsPermission({ onRequestClick }) {
    return (
        <>
            <Label>{t.s('tabs')}</Label>
            <Alert variant='warning'>
                {t.s('permissions')}
            </Alert>

            <Buttons>
                <Button
                    variant='primary'
                    onClick={onRequestClick}>
                    {t.s('continue')}
                </Button>
            </Buttons>
        </>
    )
}