import React from 'react'
import {set, unset, useDataset, useFormValue, useProjectId} from 'sanity'
import {Box, Button, Card, Flex, Stack, Text} from '@sanity/ui'
import {screenProblem} from '../lib/screenImage'

const SECTIONS = ['section1Images', 'section2Images', 'section3Images', 'section4Images']

/* "image-<id>-<width>x<height>-<ext>" → the picture's address on Sanity's image server */
const thumb = (ref, projectId, dataset) =>
  `https://cdn.sanity.io/images/${projectId}/${dataset}/${ref
    .replace(/^image-/, '')
    .replace(/-([a-z0-9]+)$/, '.$1')}?w=300&h=200&fit=crop&auto=format`

/** The landing page image: the article's own pictures to pick from with a click, those that fill a screen only; under them the usual field, to upload another one or set the crop and hotspot. */
export function LandingImageInput(props) {
  const {value, onChange, readOnly, renderDefault} = props
  const projectId = useProjectId()
  const dataset = useDataset()
  const article = useFormValue([]) || {}

  const seen = new Set()
  const pictures = [
    article.heroImage,
    ...SECTIONS.flatMap((name) => article[name] || []),
    ...(article.imageGroups || []).flatMap((group) => group.images || []),
    article.sectionFinalImage1,
  ].filter((image) => {
    const ref = image?.asset?._ref
    if (!ref || seen.has(ref) || screenProblem({asset: image.asset})) return false
    seen.add(ref)
    return true
  })
  const picked = value?.asset?._ref

  return (
    <Stack space={4}>
      {pictures.length > 0 ? (
        <Stack space={3}>
          <Text size={1} muted>
            Pick one of this article’s pictures. Only landscape pictures large enough for a full
            screen are shown.
          </Text>
          <Flex wrap="wrap" gap={2}>
            {pictures.map(({asset}) => {
              const active = asset._ref === picked
              return (
                <Button
                  key={asset._ref}
                  mode="bleed"
                  padding={1}
                  selected={active}
                  disabled={readOnly}
                  aria-label={active ? 'Remove this picture' : 'Use this picture'}
                  aria-pressed={active}
                  onClick={() =>
                    onChange(active ? unset() : set({_type: 'image', asset: {_type: 'reference', _ref: asset._ref}}))
                  }
                >
                  <img
                    src={thumb(asset._ref, projectId, dataset)}
                    alt=""
                    width={150}
                    height={100}
                    style={{
                      display: 'block',
                      borderRadius: 2,
                      objectFit: 'cover',
                      outline: active ? '3px solid currentColor' : 'none',
                    }}
                  />
                </Button>
              )
            })}
          </Flex>
        </Stack>
      ) : (
        <Card padding={3} radius={2} tone="caution">
          <Text size={1}>
            None of this article’s pictures is landscape and large enough for a full screen. Upload
            one below.
          </Text>
        </Card>
      )}
      <Box>{renderDefault(props)}</Box>
    </Stack>
  )
}
