/**
 * Model preview images.
 *
 * A model's preview can be a picture or an STL file. A picture is served as
 * it is; an STL is turned into a PNG thumbnail by the server, which keeps it,
 * so pointing an <img> straight at the STL never happens.
 */
const ModelPreview = {
    isStl: function(path) {
        return typeof path === 'string' && path.toLowerCase().endsWith('.stl');
    },

    // URL an <img> can show for this preview path
    src: function(path) {
        const endpoint = this.isStl(path) ? '/api/v1/files/preview-stl' : '/api/v1/files/download';
        return `${endpoint}?path=${encodeURIComponent(path)}`;
    },

    // From a model folder's media files, the one to show: the first picture,
    // otherwise the first STL
    pick: function(mediaFiles) {
        return mediaFiles.find(f => f.media_type && f.media_type.startsWith('image/'))
            || mediaFiles.find(f => this.isStl(f.path || f.name));
    }
};
