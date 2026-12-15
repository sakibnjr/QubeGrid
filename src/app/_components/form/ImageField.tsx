'use client';

import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { ImageOff, Trash2, Upload } from 'lucide-react';
import { Button } from '@/app/_ui/Button';
import { Input } from '@/app/_ui/Input';

interface ImageFieldProps {
  id: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

const MAX_FILE_BYTES = 4 * 1024 * 1024;

export function ImageField({
  id,
  value,
  placeholder,
  onChange,
}: ImageFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [brokenUrl, setBrokenUrl] = useState<string | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (PNG, JPG, WebP, or SVG).');
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setError('Image must be smaller than 4 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setError(null);
        setBrokenUrl(null);
        onChange(reader.result);
      }
    };
    reader.onerror = () => {
      setError('Could not read the selected file.');
    };
    reader.readAsDataURL(file);
  };

  const isLocalDataUrl = value.startsWith('data:image/');
  const imageFailed = Boolean(value) && brokenUrl === value;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5">
        <Input
          id={id}
          type="url"
          value={isLocalDataUrl ? '' : value}
          onChange={(event) => {
            setError(null);
            setBrokenUrl(null);
            onChange(event.target.value);
          }}
          placeholder={
            isLocalDataUrl
              ? 'Local image loaded | paste URL to replace'
              : placeholder ?? 'https://...'
          }
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <Button
          variant="secondary"
          size="icon"
          onClick={() => fileInputRef.current?.click()}
          title="Upload local image"
          aria-label="Upload local image"
        >
          <Upload className="h-3.5 w-3.5" />
        </Button>
        {value && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setError(null);
              setBrokenUrl(null);
              onChange('');
            }}
            title="Remove image"
            aria-label="Remove image"
          >
            <Trash2 className="h-3.5 w-3.5 text-studio-text-muted" />
          </Button>
        )}
      </div>

      {error && <p className="text-xs text-studio-danger">{error}</p>}

      {value && (
        <div className="relative overflow-hidden rounded-md border border-studio-border bg-studio-surface-subtle">
          {imageFailed ? (
            <div className="flex h-24 items-center justify-center gap-2 text-xs text-studio-text-muted">
              <ImageOff className="h-4 w-4" />
              <span>Preview unavailable for this URL</span>
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt="Selected asset preview"
              onError={() => setBrokenUrl(value)}
              className="h-24 w-full object-cover"
            />
          )}
        </div>
      )}
    </div>
  );
}
