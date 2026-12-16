<template>
    <footer class="site-footer">
        <div class="container footer-inner">
            <span class="brand-footer">Digitálna galéria</span>
            <p>Medzinárodné umenie online</p>
        </div>
    </footer>
</template>

<style scoped>
.site-footer { 
    margin-top: 70px; border-top: 1px solid var(--line); 
}
.footer-inner { 
    display: flex; align-items: center; 
    justify-content: space-between; gap: 20px; min-height: 90px; 
}
.footer-inner p { 
    margin: 0; color: var(--muted); font-size: 11px; 
}
.brand-footer { 
    font-size: 11px; font-weight: 700; letter-spacing: .18em; 
    }
</style>